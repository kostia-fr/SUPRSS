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
exports.ServiceFluxDonnees = void 0;
const common_1 = require("@nestjs/common");
const requetes_sources_donnees_service_1 = require("../../../../database/src/requetes/requetes-sources-donnees.service");
const requetes_espaces_service_1 = require("../../../../database/src/requetes/requetes-espaces.service");
const client_1 = require("@prisma/client");
const Parser = require('rss-parser');
const service_traitements_async_1 = require("./service-traitements-async");
let ServiceFluxDonnees = class ServiceFluxDonnees {
    constructor(requetesSourcesDonnees, requetesEspaces, serviceTraitementsAsync) {
        this.requetesSourcesDonnees = requetesSourcesDonnees;
        this.requetesEspaces = requetesEspaces;
        this.serviceTraitementsAsync = serviceTraitementsAsync;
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
    async creerNouvelleSource(utilisateurId, parametres) {
        const appartenance = await this.verifierAppartenanceOuEchouer(parametres.espaceId, utilisateurId);
        this.verifierDroitsEdition(appartenance.roleUtilisateur);
        const sourceCreee = await this.requetesSourcesDonnees.creerNouvelleSource(parametres);
        await this.serviceTraitementsAsync.programmerRecuperationSource(sourceCreee.id);
        return sourceCreee;
    }
    async listerSourcesParEspace(utilisateurId, espaceId) {
        await this.verifierAppartenanceOuEchouer(espaceId, utilisateurId);
        return this.requetesSourcesDonnees.obtenirSourcesParEspace(espaceId);
    }
    async mettreAJourSource(utilisateurId, sourceId, modifications) {
        const source = await this.requetesSourcesDonnees.obtenirSourceParId(sourceId);
        if (!source)
            throw new common_1.NotFoundException('Source de données introuvable');
        const appartenance = await this.verifierAppartenanceOuEchouer(source.espaceId, utilisateurId);
        this.verifierDroitsEdition(appartenance.roleUtilisateur);
        const sourceModifiee = await this.requetesSourcesDonnees.mettreAJourSource(sourceId, modifications);
        if (modifications.frequenceMiseAJour !== undefined) {
            await this.serviceTraitementsAsync.programmerRecuperationSource(sourceId);
        }
        return sourceModifiee;
    }
    async supprimerSource(utilisateurId, sourceId) {
        const source = await this.requetesSourcesDonnees.obtenirSourceParId(sourceId);
        if (!source)
            throw new common_1.NotFoundException('Source de données introuvable');
        const appartenance = await this.verifierAppartenanceOuEchouer(source.espaceId, utilisateurId);
        this.verifierDroitsEdition(appartenance.roleUtilisateur);
        await this.serviceTraitementsAsync.arreterRecuperationSource(sourceId);
        return this.requetesSourcesDonnees.supprimerSourceComplete(sourceId);
    }
    async actualiserSource(utilisateurId, sourceId) {
        const source = await this.requetesSourcesDonnees.obtenirSourceParId(sourceId);
        if (!source)
            throw new common_1.NotFoundException('Source de données introuvable');
        await this.verifierAppartenanceOuEchouer(source.espaceId, utilisateurId);
        if (source.statutSource === client_1.StatutSource.INACTIF) {
            throw new common_1.BadRequestException('La source est inactive');
        }
        const analyseurRss = new Parser();
        const fluxAnalyse = await analyseurRss.parseURL(source.urlFeed);
        const elements = fluxAnalyse.items || [];
        const articlesACreer = elements
            .map((element) => {
            var _a, _b, _c, _d, _e;
            return ({
                sourceId: source.id,
                identifiantUnique: (_a = element.guid) !== null && _a !== void 0 ? _a : null,
                urlArticle: element.link || ((_b = element.id) !== null && _b !== void 0 ? _b : ''),
                titreArticle: (_c = element.title) !== null && _c !== void 0 ? _c : '(sans titre)',
                auteurArticle: (_d = this.extraireAuteur(element)) !== null && _d !== void 0 ? _d : null,
                datePublication: this.extraireDatePublication(element),
                resumeArticle: (_e = element.contentSnippet) !== null && _e !== void 0 ? _e : null,
                texteArticle: element.content ? this.supprimerBalisesHtml(element.content) : null,
            });
        })
            .filter((article) => article.urlArticle);
        if (articlesACreer.length > 0) {
            await this.requetesSourcesDonnees.ajouterArticlesEnLot(articlesACreer);
        }
        await this.requetesSourcesDonnees.mettreAJourDateRecuperation(source.id);
        const nombreTotal = await this.requetesSourcesDonnees.compterArticlesSource(source.id);
        return { ajoutés: articlesACreer.length, totalArticlesSource: nombreTotal };
    }
    extraireAuteur(element) {
        var _a, _b;
        return (_b = (_a = (Array.isArray(element.creator) ? element.creator[0] : element.creator)) !== null && _a !== void 0 ? _a : element.author) !== null && _b !== void 0 ? _b : null;
    }
    extraireDatePublication(element) {
        if (element.isoDate) {
            return new Date(element.isoDate);
        }
        if (element.pubDate) {
            return new Date(element.pubDate);
        }
        return null;
    }
    supprimerBalisesHtml(html) {
        if (!html)
            return null;
        return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    }
    async obtenirToutesLesSources() {
        return this.requetesSourcesDonnees.obtenirToutesLesSources();
    }
};
exports.ServiceFluxDonnees = ServiceFluxDonnees;
exports.ServiceFluxDonnees = ServiceFluxDonnees = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [requetes_sources_donnees_service_1.RequetesSourcesDonneesService,
        requetes_espaces_service_1.RequetesEspacesService,
        service_traitements_async_1.ServiceTraitementsAsync])
], ServiceFluxDonnees);
//# sourceMappingURL=service-flux-donnees.js.map