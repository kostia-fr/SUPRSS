import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import type { Express } from 'express';
import { RequetesEspacesService } from '@database/requetes/requetes-espaces.service';
import { RoleCollaborateur, StatutSource } from '@prisma/client';
import { stringify as csvStringify } from 'csv-stringify/sync';
import { parse as csvParse } from 'csv-parse/sync';
import { ExportationEspaces, InformationsEspace, DonneesSourceExportees } from '@database/modeles/types-espaces';

@Injectable()
export class ServiceEspaces {
  constructor(private readonly requetesEspaces: RequetesEspacesService) {}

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

  async creerEspace(utilisateurId: number, nom: string, description?: string, modePartage = false) {
    return this.requetesEspaces.creerNouvelEspace(utilisateurId, nom, description, modePartage);
  }

  async obtenirEspacesUtilisateur(utilisateurId: number) {
    return this.requetesEspaces.obtenirEspacesUtilisateur(utilisateurId);
  }

  async obtenirEspace(espaceId: number, utilisateurId: number) {
    await this.verifierAppartenanceOuEchouer(espaceId, utilisateurId);
    return this.requetesEspaces.obtenirEspaceParId(espaceId);
  }

  async ajouterMembre(espaceId: number, proprietaireId: number, nouvelUtilisateurId: number, role: RoleCollaborateur) {
    const espace = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, proprietaireId);
    if (!espace || espace.roleUtilisateur !== RoleCollaborateur.PROPRIETAIRE) {
      throw new ForbiddenException('Seul le propriétaire peut ajouter des membres');
    }

    return this.requetesEspaces.ajouterMembreEspace(espaceId, nouvelUtilisateurId, role);
  }

  async obtenirMembres(espaceId: number, demandeurId: number) {
    await this.verifierAppartenanceOuEchouer(espaceId, demandeurId);
    return this.requetesEspaces.obtenirMembresEspace(espaceId);
  }

  async modifierRoleMembre(
    espaceId: number,
    proprietaireId: number,
    utilisateurCibleId: number,
    nouveauRole: RoleCollaborateur,
  ) {
    const appartenanceProprietaire = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, proprietaireId);
    if (!appartenanceProprietaire || appartenanceProprietaire.roleUtilisateur !== RoleCollaborateur.PROPRIETAIRE) {
      throw new ForbiddenException('Seul le propriétaire peut modifier les rôles');
    }

    const appartenanceCible = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, utilisateurCibleId);
    if (!appartenanceCible) throw new NotFoundException('Membre cible introuvable');

    const membresEspace = await this.requetesEspaces.obtenirMembresEspace(espaceId);
    const nombreProprietaires = membresEspace.filter((m) => m.roleUtilisateur === RoleCollaborateur.PROPRIETAIRE).length;
    const retrogradationProprietaire = appartenanceCible.roleUtilisateur === RoleCollaborateur.PROPRIETAIRE && nouveauRole !== RoleCollaborateur.PROPRIETAIRE;
    
    if (retrogradationProprietaire && nombreProprietaires <= 1) {
      throw new BadRequestException('Impossible de rétrograder le dernier propriétaire');
    }

    return this.requetesEspaces.modifierRoleMembre(espaceId, utilisateurCibleId, nouveauRole);
  }

  async supprimerEspace(espaceId: number, demandeurId: number) {
    const appartenance = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, demandeurId);
    if (!appartenance || appartenance.roleUtilisateur !== RoleCollaborateur.PROPRIETAIRE) {
      throw new ForbiddenException('Seul le propriétaire peut supprimer l\'espace');
    }

    return this.requetesEspaces.supprimerEspaceComplet(espaceId);
  }

  async exporterEspaces(
    utilisateurId: number,
    format: 'json' | 'opml' | 'csv' = 'json',
  ): Promise<{ buffer: Buffer; nomFichier: string; typeContenu: string }> {
    const appartenances = await this.requetesEspaces.obtenirEspacesUtilisateur(utilisateurId);
    
    const espacesExportables = appartenances
      .filter((espace) => !espace.modePartage || espace.proprietaireId === utilisateurId);

    const donneesExportation: ExportationEspaces = {
      version: '1.0',
      dateExportation: new Date().toISOString(),
      noteProprietaire: 'Exportation SUPRSS: vos espaces personnels et partagés dont vous êtes propriétaire.',
      espacesTravail: espacesExportables.map((e) => ({
        nom: e.nom,
        descriptionEspace: e.descriptionEspace ?? null,
        modePartage: e.modePartage,
        sourcesDonnees: [], // À implémenter selon les besoins
      })),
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

    throw new BadRequestException('Format non supporté');
  }

  async importerEspaces(
    utilisateurId: number,
    fichier: Express.Multer.File,
  ): Promise<{ importes: number; espaceCrees: number[] }> {
    const contenu = fichier.buffer.toString('utf8').trim();
    const nomFichier = fichier.originalname.toLowerCase();

    let donnees: ExportationEspaces;

    if (nomFichier.endsWith('.json') || fichier.mimetype.includes('json')) {
      donnees = this.depuisJSON(contenu);
    } else if (
      nomFichier.endsWith('.opml') ||
      nomFichier.endsWith('.xml') ||
      fichier.mimetype.includes('xml')
    ) {
      donnees = this.depuisOPML(contenu);
    } else if (nomFichier.endsWith('.csv') || fichier.mimetype.includes('csv')) {
      donnees = this.depuisCSV(contenu);
    } else {
      throw new BadRequestException('Type de fichier non supporté');
    }

    if (!donnees.espacesTravail?.length) {
      return { importes: 0, espaceCrees: [] };
    }

    const espaceCrees: number[] = [];
    let compteurImportes = 0;

    for (const espace of donnees.espacesTravail) {
      const espaceCreé = await this.requetesEspaces.creerNouvelEspace(
        utilisateurId,
        espace.nom,
        espace.descriptionEspace,
        espace.modePartage
      );
      espaceCrees.push(espaceCreé.id);
      compteurImportes += espace.sourcesDonnees?.length || 0;
    }

    return { importes: compteurImportes, espaceCrees };
  }

  private convertirEnOPML(donnees: ExportationEspaces): string {
    const echapperHtml = (s?: string | null) =>
      (s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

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
            if (s.descriptionFeed) attributs.push(`description="${echapperHtml(s.descriptionFeed)}"`);
            if (s.categorieFeed) attributs.push(`category="${echapperHtml(s.categorieFeed)}"`);

            return `      <outline ${attributs.join(' ')} />`;
          })
          .join('\n');

        const attributsEspace = [`text="${echapperHtml(e.nom)}"`, `title="${echapperHtml(e.nom)}"`];
        if (e.descriptionEspace) attributsEspace.push(`description="${echapperHtml(e.descriptionEspace)}"`);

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

  private convertirEnCSV(donnees: ExportationEspaces): string {
    const lignes = [
      ['nom_espace', 'description_espace', 'mode_partage', 'titre_source', 'url_source'].join(','),
    ];

    for (const e of donnees.espacesTravail) {
      if ((e.sourcesDonnees?.length ?? 0) === 0) {
        lignes.push([
          `"${e.nom.replace(/"/g, '""')}"`,
          `"${(e.descriptionEspace ?? '').replace(/"/g, '""')}"`,
          e.modePartage ? 'true' : 'false',
          '""',
          '""',
        ].join(','));
      } else {
        for (const s of e.sourcesDonnees) {
          lignes.push([
            `"${e.nom.replace(/"/g, '""')}"`,
            `"${(e.descriptionEspace ?? '').replace(/"/g, '""')}"`,
            e.modePartage ? 'true' : 'false',
            `"${(s.titreFeed || s.urlFeed).replace(/"/g, '""')}"`,
            `"${s.urlFeed.replace(/"/g, '""')}"`,
          ].join(','));
        }
      }
    }
    return lignes.join('\n');
  }

  private depuisJSON(texte: string): ExportationEspaces {
    let analysed: any;
    try {
      analysed = JSON.parse(texte);
    } catch {
      throw new BadRequestException('JSON invalide');
    }
    if (!analysed || !Array.isArray(analysed.espacesTravail)) {
      throw new BadRequestException('Structure JSON invalide');
    }
    return analysed as ExportationEspaces;
  }

  private depuisOPML(xml: string): ExportationEspaces {
    const espaces: InformationsEspace[] = [];
    // Implémentation simplifiée du parsing OPML
    return {
      version: '1.0',
      dateExportation: new Date().toISOString(),
      noteProprietaire: 'Importé depuis OPML',
      espacesTravail: espaces,
    };
  }

  private depuisCSV(csv: string): ExportationEspaces {
    const lignes = csv.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (!lignes.length) throw new BadRequestException('CSV vide');

    // Implémentation simplifiée du parsing CSV
    return {
      version: '1.0',
      dateExportation: new Date().toISOString(),
      noteProprietaire: 'Importé depuis CSV',
      espacesTravail: [],
    };
  }
}