import { Injectable, BadRequestException } from '@nestjs/common';
import { RequetesSourcesDonneesService } from '@database/requetes/requetes-sources-donnees.service';
import { RequetesEspacesService } from '@database/requetes/requetes-espaces.service';
import { RoleCollaborateur } from '@prisma/client';
import * as xml2js from 'xml2js';

@Injectable()
export class ServiceImportExport {
  constructor(
    private readonly requetesSourcesDonnees: RequetesSourcesDonneesService,
    private readonly requetesEspaces: RequetesEspacesService,
  ) {}

  /**
   * Export des flux RSS de l'utilisateur
   */
  async exporterFlux(utilisateurId: number, format: 'opml' | 'json' | 'csv') {
    // Récupérer tous les espaces de l'utilisateur
    const espaces = await this.requetesEspaces.obtenirEspacesUtilisateur(utilisateurId);
    
    // Récupérer tous les flux RSS où l'utilisateur est propriétaire de l'espace
    const fluxUtilisateur = [];
    
    for (const espace of espaces) {
      const appartenance = espace.membresEspace.find(m => m.utilisateurId === utilisateurId);
      
      // N'exporter que les flux où l'utilisateur est propriétaire ou dans un espace personnel
      if (!espace.modePartage || appartenance?.roleUtilisateur === RoleCollaborateur.PROPRIETAIRE) {
        const sources = await this.requetesSourcesDonnees.obtenirSourcesParEspace(espace.id);
        fluxUtilisateur.push(...sources.map(s => ({
          ...s,
          nomEspace: espace.nom,
          espacePartage: espace.modePartage
        })));
      }
    }

    switch (format) {
      case 'opml':
        return this.genererOPML(fluxUtilisateur);
      case 'json':
        return this.genererJSON(fluxUtilisateur);
      case 'csv':
        return this.genererCSV(fluxUtilisateur);
      default:
        throw new BadRequestException('Format non supporté');
    }
  }

  /**
   * Import de flux RSS depuis un fichier
   */
  async importerFlux(
    utilisateurId: number, 
    espaceId: number, 
    contenuFichier: string, 
    format: 'opml' | 'json' | 'csv'
  ) {
    // Vérifier que l'utilisateur est propriétaire de l'espace
    const appartenance = await this.requetesEspaces.obtenirAppartenanceEspace(espaceId, utilisateurId);
    if (!appartenance || appartenance.roleUtilisateur !== RoleCollaborateur.PROPRIETAIRE) {
      throw new BadRequestException('Permissions insuffisantes pour importer dans cet espace');
    }

    let fluxAImporter = [];

    try {
      switch (format) {
        case 'opml':
          fluxAImporter = await this.parserOPML(contenuFichier);
          break;
        case 'json':
          fluxAImporter = this.parserJSON(contenuFichier);
          break;
        case 'csv':
          fluxAImporter = this.parserCSV(contenuFichier);
          break;
        default:
          throw new BadRequestException('Format non supporté');
      }
    } catch (error) {
      throw new BadRequestException(`Erreur lors du parsing du fichier: ${error.message}`);
    }

    // Importer les flux dans l'espace
    const resultats = {
      reussis: 0,
      echoues: 0,
      doublons: 0,
      details: []
    };

    for (const flux of fluxAImporter) {
      try {
        // Vérifier si le flux existe déjà dans l'espace
        const existant = await this.requetesSourcesDonnees.obtenirSourceParUrl(espaceId, flux.urlFeed);
        
        if (existant) {
          resultats.doublons++;
          resultats.details.push({ url: flux.urlFeed, statut: 'doublon' });
        } else {
          await this.requetesSourcesDonnees.creerNouvelleSource({
            espaceId,
            titreFeed: flux.titreFeed || flux.urlFeed,
            urlFeed: flux.urlFeed,
            descriptionFeed: flux.descriptionFeed,
            categorieFeed: flux.categorieFeed,
            frequenceMiseAJour: '6-heures',
            statutSource: 'ACTIF' as any,
          });
          resultats.reussis++;
          resultats.details.push({ url: flux.urlFeed, statut: 'importé' });
        }
      } catch (error) {
        resultats.echoues++;
        resultats.details.push({ url: flux.urlFeed, statut: 'erreur', message: error.message });
      }
    }

    return resultats;
  }

  /**
   * Génération OPML
   */
  private genererOPML(flux: any[]): string {
    const opml = {
      opml: {
        $: { version: '2.0' },
        head: {
          title: 'Export SUPRSS',
          dateCreated: new Date().toISOString(),
        },
        body: {
          outline: flux.reduce((acc, source) => {
            const categorie = source.categorieFeed || 'Sans catégorie';
            let categorieOutline = acc.find(o => o.$.text === categorie);
            
            if (!categorieOutline) {
              categorieOutline = {
                $: { text: categorie, title: categorie },
                outline: []
              };
              acc.push(categorieOutline);
            }
            
            categorieOutline.outline.push({
              $: {
                type: 'rss',
                text: source.titreFeed,
                title: source.titreFeed,
                xmlUrl: source.urlFeed,
                htmlUrl: source.urlFeed,
                description: source.descriptionFeed || '',
              }
            });
            
            return acc;
          }, [])
        }
      }
    };

    const builder = new xml2js.Builder();
    return builder.buildObject(opml);
  }

  /**
   * Génération JSON
   */
  private genererJSON(flux: any[]): string {
    const exportData = {
      version: '1.0',
      generator: 'SUPRSS',
      dateExport: new Date().toISOString(),
      flux: flux.map(source => ({
        titre: source.titreFeed,
        url: source.urlFeed,
        description: source.descriptionFeed,
        categorie: source.categorieFeed,
        frequenceMiseAJour: source.frequenceMiseAJour,
        espace: source.nomEspace,
        espacePartage: source.espacePartage,
      }))
    };

    return JSON.stringify(exportData, null, 2);
  }

  /**
   * Génération CSV
   */
  private genererCSV(flux: any[]): string {
    const headers = ['Titre', 'URL', 'Description', 'Catégorie', 'Espace', 'Partagé'];
    const rows = flux.map(source => [
      this.echapperCSV(source.titreFeed),
      this.echapperCSV(source.urlFeed),
      this.echapperCSV(source.descriptionFeed || ''),
      this.echapperCSV(source.categorieFeed || ''),
      this.echapperCSV(source.nomEspace),
      source.espacePartage ? 'Oui' : 'Non'
    ]);

    return [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
  }

  /**
   * Parser OPML
   */
  private async parserOPML(contenu: string): Promise<any[]> {
    const parser = new xml2js.Parser();
    const result = await parser.parseStringPromise(contenu);
    const flux = [];

    const processOutline = (outline: any, categorie?: string) => {
      if (Array.isArray(outline)) {
        outline.forEach(o => processOutline(o, categorie));
      } else if (outline.$ && outline.$.xmlUrl) {
        flux.push({
          titreFeed: outline.$.text || outline.$.title,
          urlFeed: outline.$.xmlUrl,
          descriptionFeed: outline.$.description,
          categorieFeed: categorie || outline.$.category,
        });
      } else if (outline.outline) {
        const newCategorie = outline.$.text || outline.$.title || categorie;
        processOutline(outline.outline, newCategorie);
      }
    };

    if (result.opml?.body?.[0]?.outline) {
      processOutline(result.opml.body[0].outline);
    }

    return flux;
  }

  /**
   * Parser JSON
   */
  private parserJSON(contenu: string): any[] {
    const data = JSON.parse(contenu);
    
    // Support de différents formats JSON
    if (Array.isArray(data)) {
      return data.map(item => ({
        titreFeed: item.titre || item.title || item.name,
        urlFeed: item.url || item.xmlUrl || item.feedUrl,
        descriptionFeed: item.description,
        categorieFeed: item.categorie || item.category,
      }));
    } else if (data.flux || data.feeds || data.sources) {
      const feeds = data.flux || data.feeds || data.sources;
      return feeds.map(item => ({
        titreFeed: item.titre || item.title || item.name,
        urlFeed: item.url || item.xmlUrl || item.feedUrl,
        descriptionFeed: item.description,
        categorieFeed: item.categorie || item.category,
      }));
    }

    throw new Error('Format JSON non reconnu');
  }

  /**
   * Parser CSV
   */
  private parserCSV(contenu: string): any[] {
    const lignes = contenu.split('\n');
    if (lignes.length < 2) {
      throw new Error('Fichier CSV vide ou invalide');
    }

    // Analyser les headers pour trouver les colonnes
    const headers = lignes[0].toLowerCase().split(',').map(h => h.trim());
    const indexUrl = headers.findIndex(h => h.includes('url') || h.includes('feed'));
    const indexTitre = headers.findIndex(h => h.includes('titre') || h.includes('title') || h.includes('nom'));
    const indexDesc = headers.findIndex(h => h.includes('desc'));
    const indexCat = headers.findIndex(h => h.includes('cat') || h.includes('tag'));

    if (indexUrl === -1) {
      throw new Error('Colonne URL non trouvée dans le CSV');
    }

    return lignes.slice(1)
      .filter(ligne => ligne.trim())
      .map(ligne => {
        const colonnes = this.parserLigneCSV(ligne);
        return {
          titreFeed: colonnes[indexTitre] || colonnes[indexUrl],
          urlFeed: colonnes[indexUrl],
          descriptionFeed: colonnes[indexDesc],
          categorieFeed: colonnes[indexCat],
        };
      });
  }

  private parserLigneCSV(ligne: string): string[] {
    const resultat = [];
    let actuel = '';
    let dansGuillemets = false;

    for (let i = 0; i < ligne.length; i++) {
      const char = ligne[i];
      
      if (char === '"') {
        dansGuillemets = !dansGuillemets;
      } else if (char === ',' && !dansGuillemets) {
        resultat.push(actuel.trim());
        actuel = '';
      } else {
        actuel += char;
      }
    }
    
    resultat.push(actuel.trim());
    return resultat;
  }

  private echapperCSV(valeur: string): string {
    if (valeur.includes(',') || valeur.includes('"') || valeur.includes('\n')) {
      return `"${valeur.replace(/"/g, '""')}"`;
    }
    return valeur;
  }
}