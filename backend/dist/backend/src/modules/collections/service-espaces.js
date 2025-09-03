"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceEspaces = void 0;
const common_1 = require("@nestjs/common");
const requetes_espaces_service_1 = require("../../../../database/src/requetes/requetes-espaces.service");
const client_1 = require("@prisma/client");
let ServiceEspaces = class ServiceEspaces {
    constructor(requetesEspaces) {
        this.requetesEspaces = requetesEspaces;
    }
    async verifierAppartenanceOuEchouer(espaceId, utilisateurId) {
        const appartenance = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, utilisateurId);
        if (!appartenance)
            throw new common_1.ForbiddenException('Vous n\'êtes pas membre de cet espace');
        return appartenance;
    }
    verifierDroitsEdition(role) {
        if (role === client_1.RoleCollaborateur.LECTEUR_SEUL) {
            throw new common_1.ForbiddenException('Permissions insuffisantes');
        }
    }
    async creerEspace(utilisateurId, nom, description, modePartage = false) {
        return this.requetesEspaces.creerNouvelEspace(utilisateurId, nom, description, modePartage);
    }
    async obtenirEspacesUtilisateur(utilisateurId) {
        return this.requetesEspaces.obtenirEspacesUtilisateur(utilisateurId);
    }
    async obtenirEspace(espaceId, utilisateurId) {
        await this.verifierAppartenanceOuEchouer(espaceId, utilisateurId);
        return this.requetesEspaces.obtenirEspaceParId(espaceId);
    }
    async ajouterMembre(espaceId, proprietaireId, nouvelUtilisateurId, role) {
        const espace = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, proprietaireId);
        if (!espace || espace.roleUtilisateur !== client_1.RoleCollaborateur.PROPRIETAIRE) {
            throw new common_1.ForbiddenException('Seul le propriétaire peut ajouter des membres');
        }
        return this.requetesEspaces.ajouterMembreEspace(espaceId, nouvelUtilisateurId, role);
    }
    async obtenirMembres(espaceId, demandeurId) {
        await this.verifierAppartenanceOuEchouer(espaceId, demandeurId);
        return this.requetesEspaces.obtenirMembresEspace(espaceId);
    }
    async modifierRoleMembre(espaceId, proprietaireId, utilisateurCibleId, nouveauRole) {
        const appartenanceProprietaire = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, proprietaireId);
        if (!appartenanceProprietaire || appartenanceProprietaire.roleUtilisateur !== client_1.RoleCollaborateur.PROPRIETAIRE) {
            throw new common_1.ForbiddenException('Seul le propriétaire peut modifier les rôles');
        }
        const appartenanceCible = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, utilisateurCibleId);
        if (!appartenanceCible)
            throw new common_1.NotFoundException('Membre cible introuvable');
        const membresEspace = await this.requetesEspaces.obtenirMembresEspace(espaceId);
        const nombreProprietaires = membresEspace.filter((m) => m.roleUtilisateur === client_1.RoleCollaborateur.PROPRIETAIRE).length;
        const retrogradationProprietaire = appartenanceCible.roleUtilisateur === client_1.RoleCollaborateur.PROPRIETAIRE && nouveauRole !== client_1.RoleCollaborateur.PROPRIETAIRE;
        if (retrogradationProprietaire && nombreProprietaires <= 1) {
            throw new common_1.BadRequestException('Impossible de rétrograder le dernier propriétaire');
        }
        return this.requetesEspaces.modifierRoleMembre(espaceId, utilisateurCibleId, nouveauRole);
    }
    async supprimerEspace(espaceId, demandeurId) {
        const appartenance = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, demandeurId);
        if (!appartenance || appartenance.roleUtilisateur !== client_1.RoleCollaborateur.PROPRIETAIRE) {
            throw new common_1.ForbiddenException('Seul le propriétaire peut supprimer l\'espace');
        }
        return this.requetesEspaces.supprimerEspaceComplet(espaceId);
    }
    async exporterEspaces(utilisateurId, format = 'json') {
        const appartenances = await this.requetesEspaces.obtenirEspacesUtilisateur(utilisateurId);
        const espacesExportables = appartenances
            .filter((espace) => !espace.modePartage || espace.proprietaireId === utilisateurId);
        const donneesExportation = {
            version: '1.0',
            dateExportation: new Date().toISOString(),
            noteProprietaire: 'Exportation SUPRSS: vos espaces personnels et partagés dont vous êtes propriétaire.',
            espacesTravail: espacesExportables.map((e) => {
                var _a;
                return ({
                    nom: e.nom,
                    descriptionEspace: (_a = e.descriptionEspace) !== null && _a !== void 0 ? _a : null,
                    modePartage: e.modePartage,
                    sourcesDonnees: [],
                });
            }),
        };
        if (format === 'json') {
            const tampon = Buffer.from(JSON.stringify(donneesExportation, null, 2), 'utf8');
            return {
                buffer: tampon,
                nomFichier: 'espaces-suprss.json',
                typeContenu: 'application/json; charset=utf-8',
            };
        }
        if (format === 'opml') {
            const xml = this.convertirEnOPML(donneesExportation);
            return {
                buffer: Buffer.from(xml, 'utf8'),
                nomFichier: 'espaces-suprss.opml',
                typeContenu: 'text/xml; charset=utf-8',
            };
        }
        if (format === 'csv') {
            const csv = this.convertirEnCSV(donneesExportation);
            return {
                buffer: Buffer.from(csv, 'utf8'),
                nomFichier: 'espaces-suprss.csv',
                typeContenu: 'text/csv; charset=utf-8',
            };
        }
        throw new common_1.BadRequestException('Format non supporté');
    }
    async importerEspaces(utilisateurId, fichier) {
        var _a, _b;
        const contenu = fichier.buffer.toString('utf8').trim();
        const nomFichier = fichier.originalname.toLowerCase();
        let donnees;
        if (nomFichier.endsWith('.json') || fichier.mimetype.includes('json')) {
            donnees = this.depuisJSON(contenu);
        }
        else if (nomFichier.endsWith('.opml') ||
            nomFichier.endsWith('.xml') ||
            fichier.mimetype.includes('xml')) {
            donnees = this.depuisOPML(contenu);
        }
        else if (nomFichier.endsWith('.csv') || fichier.mimetype.includes('csv')) {
            donnees = this.depuisCSV(contenu);
        }
        else {
            throw new common_1.BadRequestException('Type de fichier non supporté');
        }
        if (!((_a = donnees.espacesTravail) === null || _a === void 0 ? void 0 : _a.length)) {
            return { importes: 0, espaceCrees: [] };
        }
        const espaceCrees = [];
        let compteurImportes = 0;
        for (const espace of donnees.espacesTravail) {
            const espaceCreé = await this.requetesEspaces.creerNouvelEspace(utilisateurId, espace.nom, espace.descriptionEspace, espace.modePartage);
            espaceCrees.push(espaceCreé.id);
            compteurImportes += ((_b = espace.sourcesDonnees) === null || _b === void 0 ? void 0 : _b.length) || 0;
        }
        return { importes: compteurImportes, espaceCrees };
    }
    convertirEnOPML(donnees) {
        const echapperHtml = (s) => (s !== null && s !== void 0 ? s : '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
        const contours = donnees.espacesTravail
            .map((e) => {
            const sourcesDonnees = (e.sourcesDonnees || [])
                .map((s) => {
                const attributs = [
                    `text="${echapperHtml(s.titreFeed || s.urlFeed)}"`,
                    `title="${echapperHtml(s.titreFeed || s.urlFeed)}"`,
                    `type="rss"`,
                    `xmlUrl="${echapperHtml(s.urlFeed)}"`,
                ];
                if (s.descriptionFeed)
                    attributs.push(`description="${echapperHtml(s.descriptionFeed)}"`);
                if (s.categorieFeed)
                    attributs.push(`category="${echapperHtml(s.categorieFeed)}"`);
                return `      <outline ${attributs.join(' ')} />`;
            })
                .join('\n');
            const attributsEspace = [`text="${echapperHtml(e.nom)}"`, `title="${echapperHtml(e.nom)}"`];
            if (e.descriptionEspace)
                attributsEspace.push(`description="${echapperHtml(e.descriptionEspace)}"`);
            return `    <outline ${attributsEspace.join(' ')}>\n${sourcesDonnees}\n    </outline>`;
        })
            .join('\n');
        return `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>Export Espaces SUPRSS</title>
    <dateCreated>${donnees.dateExportation}</dateCreated>
  </head>
  <body>
${contours}
  </body>
</opml>
`;
    }
    convertirEnCSV(donnees) {
        var _a, _b, _c, _d;
        const lignes = [
            ['nom_espace', 'description_espace', 'mode_partage', 'titre_source', 'url_source'].join(','),
        ];
        for (const e of donnees.espacesTravail) {
            if (((_b = (_a = e.sourcesDonnees) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) === 0) {
                lignes.push([
                    `"${e.nom.replace(/"/g, '""')}"`,
                    `"${((_c = e.descriptionEspace) !== null && _c !== void 0 ? _c : '').replace(/"/g, '""')}"`,
                    e.modePartage ? 'true' : 'false',
                    '""',
                    '""',
                ].join(','));
            }
            else {
                for (const s of e.sourcesDonnees) {
                    lignes.push([
                        `"${e.nom.replace(/"/g, '""')}"`,
                        `"${((_d = e.descriptionEspace) !== null && _d !== void 0 ? _d : '').replace(/"/g, '""')}"`,
                        e.modePartage ? 'true' : 'false',
                        `"${(s.titreFeed || s.urlFeed).replace(/"/g, '""')}"`,
                        `"${s.urlFeed.replace(/"/g, '""')}"`,
                    ].join(','));
                }
            }
        }
        return lignes.join('\n');
    }
    depuisJSON(texte) {
        let analysed;
        try {
            analysed = JSON.parse(texte);
        }
        catch (_a) {
            throw new common_1.BadRequestException('JSON invalide');
        }
        if (!analysed || !Array.isArray(analysed.espacesTravail)) {
            throw new common_1.BadRequestException('Structure JSON invalide');
        }
        return analysed;
    }
    depuisOPML(xml) {
        const espaces = [];
        return {
            version: '1.0',
            dateExportation: new Date().toISOString(),
            noteProprietaire: 'Importé depuis OPML',
            espacesTravail: espaces,
        };
    }
    depuisCSV(csv) {
        const lignes = csv.split(/\r?\n/).filter((l) => l.trim().length > 0);
        if (!lignes.length)
            throw new common_1.BadRequestException('CSV vide');
        return {
            version: '1.0',
            dateExportation: new Date().toISOString(),
            noteProprietaire: 'Importé depuis CSV',
            espacesTravail: [],
        };
    }
};
exports.ServiceEspaces = ServiceEspaces;
exports.ServiceEspaces = ServiceEspaces = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [requetes_espaces_service_1.RequetesEspacesService])
], ServiceEspaces);
//# sourceMappingURL=service-espaces.js.map