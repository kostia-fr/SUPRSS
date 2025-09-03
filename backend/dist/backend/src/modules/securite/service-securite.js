"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceSecurite = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const requetes_utilisateurs_service_1 = require("../../../../database/src/requetes/requetes-utilisateurs.service");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ServiceSecurite = class ServiceSecurite {
    constructor(serviceJwt, requetesUtilisateurs, gestionnaireBDD) {
        this.serviceJwt = serviceJwt;
        this.requetesUtilisateurs = requetesUtilisateurs;
        this.gestionnaireBDD = gestionnaireBDD;
    }
    genererJeton(utilisateur) {
        const donneesJeton = { sub: utilisateur.id, email: utilisateur.adresseEmail };
        return this.serviceJwt.sign(donneesJeton);
    }
    creerEtatOAuth(donnees) {
        return this.serviceJwt.sign(donnees, { expiresIn: '10m' });
    }
    async tenterDecoderEtatOAuth(etat) {
        if (!etat)
            return null;
        try {
            return this.serviceJwt.verify(etat);
        }
        catch (_a) {
            return null;
        }
    }
    async enregistrerUtilisateur(email, motDePasse, nom) {
        const utilisateurExistant = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(email);
        if (utilisateurExistant)
            throw new common_1.BadRequestException('Adresse électronique déjà utilisée');
        if (!motDePasse || motDePasse.length < 8) {
            throw new common_1.BadRequestException('Le mot de passe doit contenir au moins 8 caractères');
        }
        const motDePasseHash = await bcrypt.hash(motDePasse, 10);
        return this.requetesUtilisateurs.creerNouvelUtilisateur(email, motDePasseHash, nom);
    }
    async connecterUtilisateur(email, motDePasse) {
        const utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(email);
        if (!utilisateur || !utilisateur.motDePasseHash) {
            throw new common_1.UnauthorizedException('Identifiants non valides');
        }
        const motDePasseValide = await bcrypt.compare(motDePasse, utilisateur.motDePasseHash);
        if (!motDePasseValide)
            throw new common_1.UnauthorizedException('Identifiants non valides');
        const jetonAcces = this.genererJeton(utilisateur);
        const profilUtilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateur.id);
        return {
            jeton_acces: jetonAcces,
            utilisateur: profilUtilisateur,
        };
    }
    async modifierMotDePasse(utilisateurId, motDePasseActuel, nouveauMotDePasse) {
        var _a;
        const utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(((_a = (await this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateurId))) === null || _a === void 0 ? void 0 : _a.adresseEmail) || '');
        if (!utilisateur || !utilisateur.motDePasseHash) {
            throw new common_1.UnauthorizedException('Compte sans mot de passe local');
        }
        const motDePasseValide = await bcrypt.compare(motDePasseActuel, utilisateur.motDePasseHash);
        if (!motDePasseValide)
            throw new common_1.UnauthorizedException('Mot de passe actuel invalide');
        if (!nouveauMotDePasse || nouveauMotDePasse.length < 8) {
            throw new common_1.BadRequestException('Le nouveau mot de passe doit contenir au moins 8 caractères');
        }
        const nouveauHash = await bcrypt.hash(nouveauMotDePasse, 10);
        await this.requetesUtilisateurs.modifierMotDePasse(utilisateurId, nouveauHash);
        return { succes: true };
    }
    async obtenirProfilUtilisateur(utilisateurId) {
        return this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateurId);
    }
    async mettreAJourPreferencesUtilisateur(utilisateurId, preferences) {
        return this.requetesUtilisateurs.mettreAJourPreferencesUtilisateur(utilisateurId, preferences);
    }
    async demarrerLiaisonGoogle(utilisateurId, uriRedirection) {
        const etat = this.creerEtatOAuth({ mode: 'lier', sub: utilisateurId, redirect: uriRedirection });
        const identifiantClient = process.env.GOOGLE_CLIENT_ID;
        const rappelEncode = encodeURIComponent(process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback');
        const porteeEncodee = encodeURIComponent('email profile');
        const urlOAuth = `https://accounts.google.com/o/oauth2/v2/auth` +
            `?client_id=${identifiantClient}` +
            `&redirect_uri=${rappelEncode}` +
            `&response_type=code` +
            `&scope=${porteeEncodee}` +
            `&state=${encodeURIComponent(etat)}` +
            `&access_type=offline` +
            `&include_granted_scopes=true` +
            `&prompt=consent`;
        return { url: urlOAuth };
    }
    async lierCompteOAuth(utilisateurId, fournisseur, profil, jetonAcces, jetonRafraichissement) {
        const identifiantFournisseur = profil === null || profil === void 0 ? void 0 : profil.id;
        if (!identifiantFournisseur)
            throw new common_1.UnauthorizedException('Profil OAuth invalide');
        const compteExistant = await this.gestionnaireBDD.compteExterne.findUnique({
            where: { fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur } },
            include: { utilisateur: true },
        });
        if (compteExistant && compteExistant.utilisateurId !== utilisateurId) {
            throw new common_1.ConflictException('Ce compte Google est déjà lié à un autre utilisateur');
        }
        if (!compteExistant) {
            await this.gestionnaireBDD.compteExterne.create({
                data: {
                    fournisseurIdentite: fournisseur,
                    identifiantFournisseur,
                    utilisateurId,
                    jetonAcces,
                    jetonRafraichissement,
                },
            });
        }
        else if (jetonAcces || jetonRafraichissement) {
            await this.gestionnaireBDD.compteExterne.update({
                where: { fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur } },
                data: { jetonAcces, jetonRafraichissement },
            });
        }
        const utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateurId);
        if (!utilisateur)
            throw new common_1.UnauthorizedException('Utilisateur introuvable');
        const jeton = this.genererJeton({ id: utilisateur.id, adresseEmail: utilisateur.adresseEmail });
        return {
            jeton_acces: jeton,
            utilisateur,
        };
    }
    async validerConnexionOAuth(profil, fournisseur, jetonAcces, jetonRafraichissement) {
        var _a, _b;
        const email = (_b = (_a = profil === null || profil === void 0 ? void 0 : profil.emails) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.value;
        const identifiantFournisseur = profil === null || profil === void 0 ? void 0 : profil.id;
        if (!identifiantFournisseur) {
            throw new common_1.UnauthorizedException('Profil OAuth invalide');
        }
        if (!email) {
            throw new common_1.BadRequestException('Impossible d\'obtenir l\'adresse électronique');
        }
        let compte = await this.gestionnaireBDD.compteExterne.findUnique({
            where: {
                fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur },
            },
            include: { utilisateur: true },
        });
        if (!compte) {
            let utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(email);
            if (!utilisateur) {
                utilisateur = await this.gestionnaireBDD.utilisateurSysteme.create({
                    data: {
                        adresseEmail: email,
                        nomComplet: (profil === null || profil === void 0 ? void 0 : profil.displayName) || '',
                        comptesLies: {
                            create: {
                                fournisseurIdentite: fournisseur,
                                identifiantFournisseur,
                                jetonAcces,
                                jetonRafraichissement
                            },
                        },
                    },
                });
            }
            else {
                await this.gestionnaireBDD.compteExterne.create({
                    data: {
                        fournisseurIdentite: fournisseur,
                        identifiantFournisseur,
                        utilisateurId: utilisateur.id,
                        jetonAcces,
                        jetonRafraichissement,
                    },
                });
            }
            compte = await this.gestionnaireBDD.compteExterne.findUnique({
                where: { fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur } },
                include: { utilisateur: true },
            });
        }
        if (!(compte === null || compte === void 0 ? void 0 : compte.utilisateur))
            throw new common_1.UnauthorizedException('Échec de la connexion OAuth');
        const jeton = this.genererJeton(compte.utilisateur);
        const profilUtilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParId(compte.utilisateur.id);
        return {
            jeton_acces: jeton,
            utilisateur: profilUtilisateur,
        };
    }
};
exports.ServiceSecurite = ServiceSecurite;
exports.ServiceSecurite = ServiceSecurite = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        requetes_utilisateurs_service_1.RequetesUtilisateursService,
        gestionnaire_prisma_service_1.GestionnairePrismaService])
], ServiceSecurite);
//# sourceMappingURL=service-securite.js.map