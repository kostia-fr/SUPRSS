'use client';
import { useState, useRef } from 'react';
import { api } from '@/lib/api';

type Props = {
  ouvert: boolean;
  fermer: () => void;
  token: string;
  espaceId?: number;
  espaces?: Array<{ id: number; nom: string }>;
  rafraichir?: () => void;
};

export default function ImportExportModal({ ouvert, fermer, token, espaceId, espaces = [], rafraichir }: Props) {
  const [ongletActif, setOngletActif] = useState<'export' | 'import'>('export');
  const [formatExport, setFormatExport] = useState<'opml' | 'json' | 'csv'>('opml');
  const [exportEnCours, setExportEnCours] = useState(false);
  const [importEnCours, setImportEnCours] = useState(false);
  const [espaceSelection, setEspaceSelection] = useState(espaceId || 0);
  const [apercu, setApercu] = useState<any>(null);
  const [resultatImport, setResultatImport] = useState<any>(null);
  
  const inputFichierRef = useRef<HTMLInputElement>(null);
  const [fichierSelectionne, setFichierSelectionne] = useState<File | null>(null);

  const gererExport = async () => {
    setExportEnCours(true);
    try {
      await api.exporterFlux(token, formatExport);
      alert('Export réussi ! Le fichier a été téléchargé.');
      fermer();
    } catch (erreur) {
      console.error('Erreur lors de l\'export:', erreur);
      alert('Erreur lors de l\'export des flux RSS');
    } finally {
      setExportEnCours(false);
    }
  };

  const gererSelectionFichier = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fichier = e.target.files?.[0];
    if (!fichier) return;
    
    setFichierSelectionne(fichier);
    setApercu(null);
    setResultatImport(null);
    
    // Prévisualiser automatiquement
    try {
      const preview = await api.previsualiserImport(token, fichier);
      setApercu(preview);
    } catch (erreur) {
      console.error('Erreur lors de la prévisualisation:', erreur);
    }
  };

  const gererImport = async () => {
    if (!fichierSelectionne || !espaceSelection) {
      alert('Veuillez sélectionner un fichier et un espace');
      return;
    }

    setImportEnCours(true);
    try {
      const resultat = await api.importerFlux(token, espaceSelection, fichierSelectionne);
      setResultatImport(resultat);
      
      if (resultat.reussis > 0 && rafraichir) {
        setTimeout(rafraichir, 1000); // Rafraîchir après 1s
      }
    } catch (erreur) {
      console.error('Erreur lors de l\'import:', erreur);
      alert('Erreur lors de l\'import des flux RSS');
    } finally {
      setImportEnCours(false);
    }
  };

  if (!ouvert) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center p-4">
      <div className="card w-full max-w-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Import/Export de flux RSS</h2>
          <button
            className="btn btn-ghost"
            onClick={fermer}
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {/* Avertissement */}
        <div className="alert alert-warning mb-4">
          <span className="text-sm">
            ⚠️ Les données exportées seront en format brut et lisible. 
            Assurez-vous de protéger vos fichiers exportés si ils contiennent des informations sensibles.
          </span>
        </div>

        {/* Onglets */}
        <div className="tabs tabs-boxed mb-4">
          <button
            className={`tab ${ongletActif === 'export' ? 'tab-active' : ''}`}
            onClick={() => setOngletActif('export')}
          >
            Exporter
          </button>
          <button
            className={`tab ${ongletActif === 'import' ? 'tab-active' : ''}`}
            onClick={() => setOngletActif('import')}
          >
            Importer
          </button>
        </div>

        {/* Contenu Export */}
        {ongletActif === 'export' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Exportez tous vos flux RSS dans le format de votre choix.
              Seuls les flux dont vous êtes propriétaire seront exportés.
            </p>

            <div>
              <label className="text-sm font-medium">Format d'export</label>
              <select
                className="select w-full mt-1"
                value={formatExport}
                onChange={(e) => setFormatExport(e.target.value as any)}
              >
                <option value="opml">OPML (Recommandé - Compatible avec la plupart des lecteurs RSS)</option>
                <option value="json">JSON (Format structuré lisible)</option>
                <option value="csv">CSV (Format tableau pour Excel/Google Sheets)</option>
              </select>
            </div>

            <div className="flex justify-end gap-2">
              <button
                className="btn btn-ghost"
                onClick={fermer}
                disabled={exportEnCours}
              >
                Annuler
              </button>
              <button
                className="btn btn-primary"
                onClick={gererExport}
                disabled={exportEnCours}
              >
                {exportEnCours ? 'Export en cours...' : 'Exporter'}
              </button>
            </div>
          </div>
        )}

        {/* Contenu Import */}
        {ongletActif === 'import' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Importez une liste de flux RSS depuis un fichier OPML, JSON ou CSV.
            </p>

            {/* Sélection d'espace */}
            {espaces.length > 1 && (
              <div>
                <label className="text-sm font-medium">Importer dans l'espace</label>
                <select
                  className="select w-full mt-1"
                  value={espaceSelection}
                  onChange={(e) => setEspaceSelection(parseInt(e.target.value))}
                >
                  <option value={0}>-- Sélectionner un espace --</option>
                  {espaces.map(espace => (
                    <option key={espace.id} value={espace.id}>
                      {espace.nom}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Sélection de fichier */}
            <div>
              <label className="text-sm font-medium">Fichier à importer</label>
              <input
                ref={inputFichierRef}
                type="file"
                accept=".opml,.xml,.json,.csv"
                onChange={gererSelectionFichier}
                className="file-input file-input-bordered w-full mt-1"
              />
            </div>

            {/* Aperçu */}
            {apercu && (
              <div className="alert alert-info">
                <div>
                  <p className="font-semibold">Aperçu du fichier</p>
                  <p className="text-sm">Format détecté : {apercu.format?.toUpperCase()}</p>
                  <p className="text-sm">Nombre de flux : {apercu.nombreFlux}</p>
                  {apercu.flux?.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm font-medium">Premiers flux :</p>
                      <ul className="text-xs list-disc list-inside">
                        {apercu.flux.slice(0, 5).map((f: any, i: number) => (
                          <li key={i}>{f.titreFeed || f.urlFeed}</li>
                        ))}
                        {apercu.nombreFlux > 5 && (
                          <li>... et {apercu.nombreFlux - 5} autres</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Résultat d'import */}
            {resultatImport && (
              <div className="alert alert-success">
                <div>
                  <p className="font-semibold">Import terminé</p>
                  <p className="text-sm">✅ Importés : {resultatImport.reussis}</p>
                  {resultatImport.doublons > 0 && (
                    <p className="text-sm">⚠️ Doublons ignorés : {resultatImport.doublons}</p>
                  )}
                  {resultatImport.echoues > 0 && (
                    <p className="text-sm">❌ Échecs : {resultatImport.echoues}</p>
                  )}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button
                className="btn btn-ghost"
                onClick={fermer}
                disabled={importEnCours}
              >
                {resultatImport ? 'Fermer' : 'Annuler'}
              </button>
              {!resultatImport && (
                <button
                  className="btn btn-primary"
                  onClick={gererImport}
                  disabled={importEnCours || !fichierSelectionne || !espaceSelection}
                >
                  {importEnCours ? 'Import en cours...' : 'Importer'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}