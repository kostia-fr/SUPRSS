import { RoleCollaborateur, StatutSource } from '@prisma/client';

export type InformationsEspace = {
  nom: string;
  descriptionEspace?: string | null;
  modePartage: boolean;
  sourcesDonnees: DonneesSourceExportees[];
};

export type DonneesSourceExportees = {
  titreFeed: string;
  urlFeed: string;
  descriptionFeed?: string | null;
  categorieFeed?: string | null;
  frequenceMiseAJour?: 'horaire' | '6h' | 'quotidien' | null;
  statutSource: 'ACTIF' | 'INACTIF';
};

export type ExportationEspaces = {
  version: '1.0';
  dateExportation: string;
  noteProprietaire: string;
  espacesTravail: InformationsEspace[];
};