import {
  Controller,
  Get,
  Post,
  Query,
  Body,
  UseGuards,
  Request,
  Header,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ServiceImportExport } from './service-import-export';
import { GardeJwt } from '../securite/garde-jwt';

@Controller('api/v1/flux')
@UseGuards(GardeJwt)
export class ControleurImportExport {
  constructor(private readonly serviceImportExport: ServiceImportExport) {}

  /**
   * Export des flux RSS de l'utilisateur
   */
  @Get('export')
  async exporterFlux(
    @Request() requete,
    @Query('format') format: 'opml' | 'json' | 'csv' = 'opml'
  ) {
    const contenu = await this.serviceImportExport.exporterFlux(
      requete.user.userId,
      format
    );

    // Définir les headers selon le format
    const headers: Record<string, string> = {};
    let filename = `export_suprss_${new Date().toISOString().split('T')[0]}`;

    switch (format) {
      case 'opml':
        headers['Content-Type'] = 'application/xml';
        filename += '.opml';
        break;
      case 'json':
        headers['Content-Type'] = 'application/json';
        filename += '.json';
        break;
      case 'csv':
        headers['Content-Type'] = 'text/csv';
        filename += '.csv';
        break;
    }

    headers['Content-Disposition'] = `attachment; filename="${filename}"`;

    return {
      headers,
      contenu,
      filename,
    };
  }

  /**
   * Import de flux RSS depuis un fichier
   */
  @Post('import')
  @UseInterceptors(FileInterceptor('fichier'))
  async importerFlux(
    @Request() requete,
    @UploadedFile() fichier: Express.Multer.File,
    @Body('espaceId') espaceId: string,
    @Body('format') format?: 'opml' | 'json' | 'csv'
  ) {
    if (!fichier) {
      throw new BadRequestException('Aucun fichier fourni');
    }

    if (!espaceId) {
      throw new BadRequestException('Espace non spécifié');
    }

    // Détecter automatiquement le format si non fourni
    let formatDetecte = format;
    if (!formatDetecte) {
      const extension = fichier.originalname.split('.').pop()?.toLowerCase();
      switch (extension) {
        case 'opml':
        case 'xml':
          formatDetecte = 'opml';
          break;
        case 'json':
          formatDetecte = 'json';
          break;
        case 'csv':
          formatDetecte = 'csv';
          break;
        default:
          throw new BadRequestException('Format de fichier non reconnu');
      }
    }

    const contenuFichier = fichier.buffer.toString('utf-8');

    const resultat = await this.serviceImportExport.importerFlux(
      requete.user.userId,
      parseInt(espaceId),
      contenuFichier,
      formatDetecte
    );

    return {
      message: 'Import terminé',
      ...resultat,
    };
  }

  /**
   * Aperçu du fichier avant import
   */
  @Post('import/preview')
  @UseInterceptors(FileInterceptor('fichier'))
  async previsualiserImport(
    @Request() requete,
    @UploadedFile() fichier: Express.Multer.File,
    @Body('format') format?: 'opml' | 'json' | 'csv'
  ) {
    if (!fichier) {
      throw new BadRequestException('Aucun fichier fourni');
    }

    // Détecter automatiquement le format
    let formatDetecte = format;
    if (!formatDetecte) {
      const extension = fichier.originalname.split('.').pop()?.toLowerCase();
      switch (extension) {
        case 'opml':
        case 'xml':
          formatDetecte = 'opml';
          break;
        case 'json':
          formatDetecte = 'json';
          break;
        case 'csv':
          formatDetecte = 'csv';
          break;
        default:
          throw new BadRequestException('Format de fichier non reconnu');
      }
    }

    const contenuFichier = fichier.buffer.toString('utf-8');

    // Parser le fichier pour obtenir la liste des flux sans les importer
    try {
      let flux = [];
      
      switch (formatDetecte) {
        case 'opml':
          // Utiliser la méthode privée via une méthode publique temporaire
          flux = await (this.serviceImportExport as any).parserOPML(contenuFichier);
          break;
        case 'json':
          flux = (this.serviceImportExport as any).parserJSON(contenuFichier);
          break;
        case 'csv':
          flux = (this.serviceImportExport as any).parserCSV(contenuFichier);
          break;
      }

      return {
        nombreFlux: flux.length,
        flux: flux.slice(0, 10), // Limiter l'aperçu aux 10 premiers
        format: formatDetecte,
      };
    } catch (error) {
      throw new BadRequestException(`Erreur lors de l'analyse du fichier: ${error.message}`);
    }
  }
}