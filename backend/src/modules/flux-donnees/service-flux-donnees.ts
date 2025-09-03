import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { RequetesSourcesDonneesService } from '@database/requetes/requetes-sources-donnees.service';
import { RequetesEspacesService } from '@database/requetes/requetes-espaces.service';
import { RoleCollaborateur, StatutSource } from '@prisma/client';
const Parser = require('rss-parser');
import { ServiceTraitementsAsync } from './service-traitements-async';

@Injectable()
export class ServiceFluxDonnees {
  constructor(
    private readonly requetesSourcesDonnees: RequetesSourcesDonneesService,
    private readonly requetesEspaces: RequetesEspacesService,
    private readonly serviceTraitementsAsync: ServiceTraitementsAsync
  ) {}

  private async verifierAppartenanceOuEchouer(espaceId: number, utilisateurId: number) {
    const appartenance = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, utilisateurId);
    if (!appartenance) throw new ForbiddenException('Vous n\'êtes pas membre de cet espace');
    return appartenance;
  }

  private verifierDroitsEdition(role: RoleCollaborateur) {
    if (role === RoleCollaborateur.LECTEUR_SEUL) {
      throw new ForbiddenException('Permissions insuffisantes');
    }
  }

  async creerNouvelleSource(utilisateurId: number, parametres: {
    espaceId: number;
    titreFeed: string;
    urlFeed: string;
    descriptionFeed?: string;
    categorieFeed?: string;
    frequenceMiseAJour?: string;
    statutSource?: StatutSource;
  }) {
    const appartenance = await this.verifierAppartenanceOuEchouer(parametres.espaceId, utilisateurId);
    this.verifierDroitsEdition(appartenance.roleUtilisateur);

    const sourceCreee = await this.requetesSourcesDonnees.creerNouvelleSource(parametres);

    await this.serviceTraitementsAsync.programmerRecuperationSource(sourceCreee.id);
    return sourceCreee;
  }

  async listerSourcesParEspace(utilisateurId: number, espaceId: number) {
    await this.verifierAppartenanceOuEchouer(espaceId, utilisateurId);
    return this.requetesSourcesDonnees.obtenirSourcesParEspace(espaceId);
  }

  async mettreAJourSource(utilisateurId: number, sourceId: number, modifications: {
    titreFeed?: string;
    descriptionFeed?: string;
    categorieFeed?: string;
    frequenceMiseAJour?: string;
    statutSource?: StatutSource;
  }) {
    const source = await this.requetesSourcesDonnees.obtenirSourceParId(sourceId);
    if (!source) throw new NotFoundException('Source de données introuvable');

    const appartenance = await this.verifierAppartenanceOuEchouer(source.espaceId, utilisateurId);
    this.verifierDroitsEdition(appartenance.roleUtilisateur);

    const sourceModifiee = await this.requetesSourcesDonnees.mettreAJourSource(sourceId, modifications);

    if (modifications.frequenceMiseAJour !== undefined) {
      await this.serviceTraitementsAsync.programmerRecuperationSource(sourceId);
    }

    return sourceModifiee;
  }

  async supprimerSource(utilisateurId: number, sourceId: number) {
    const source = await this.requetesSourcesDonnees.obtenirSourceParId(sourceId);
    if (!source) throw new NotFoundException('Source de données introuvable');

    const appartenance = await this.verifierAppartenanceOuEchouer(source.espaceId, utilisateurId);
    this.verifierDroitsEdition(appartenance.roleUtilisateur);

    await this.serviceTraitementsAsync.arreterRecuperationSource(sourceId);
    return this.requetesSourcesDonnees.supprimerSourceComplete(sourceId);
  }

  async actualiserSource(utilisateurId: number, sourceId: number) {
    const source = await this.requetesSourcesDonnees.obtenirSourceParId(sourceId);
    if (!source) throw new NotFoundException('Source de données introuvable');

    await this.verifierAppartenanceOuEchouer(source.espaceId, utilisateurId);

    if (source.statutSource === StatutSource.INACTIF) {
      throw new BadRequestException('La source est inactive');
    }

    const analyseurRss = new Parser();
    const fluxAnalyse = await analyseurRss.parseURL(source.urlFeed);
    const elements = fluxAnalyse.items || [];

    const articlesACreer = elements
      .map((element) => ({
        sourceId: source.id,
        identifiantUnique: element.guid ?? null,
        urlArticle: element.link || (element.id ?? ''),
        titreArticle: element.title ?? '(sans titre)',
        auteurArticle: this.extraireAuteur(element) ?? null,
        datePublication: this.extraireDatePublication(element),
        resumeArticle: element.contentSnippet ?? null,
        texteArticle: element.content ? this.supprimerBalisesHtml(element.content) : null,
      }))
      .filter((article) => article.urlArticle);

    if (articlesACreer.length > 0) {
      await this.requetesSourcesDonnees.ajouterArticlesEnLot(articlesACreer);
    }

    await this.requetesSourcesDonnees.mettreAJourDateRecuperation(source.id);

    const nombreTotal = await this.requetesSourcesDonnees.compterArticlesSource(source.id);
    return { ajoutés: articlesACreer.length, totalArticlesSource: nombreTotal };
  }

  private extraireAuteur(element: any): string | null {
    return (Array.isArray(element.creator) ? element.creator[0] : element.creator) ??
           (element as any).author ??
           null;
  }

  private extraireDatePublication(element: any): Date | null {
    if ((element as any).isoDate) {
      return new Date((element as any).isoDate);
    }
    if (element.pubDate) {
      return new Date(element.pubDate);
    }
    return null;
  }

  private supprimerBalisesHtml(html?: string): string | null {
    if (!html) return null;
    return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  async obtenirToutesLesSources() {
    return this.requetesSourcesDonnees.obtenirToutesLesSources();
  }
}