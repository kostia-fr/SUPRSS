'use client';
import { useState, useEffect, useRef } from 'react';
import type { SourceDonnees } from '@/lib/types';

// Props adaptées au nouveau système d'espaces
type Props = {
  onSubmit: (donnees: {
    titreFeed: string;
    urlFeed: string;
    descriptionFeed?: string;
    categorieFeed?: string;
    frequenceMiseAJour?: string;
  }) => Promise<void>;
};

// Formulaire pour ajouter une source RSS adapté au backend refactorisé
export default function FormulaireSource({ onSubmit }: Props) {
  const [ouvert, setOuvert] = useState(false);

  // Champs formulaire adaptés
  const [titreFeed, setTitreFeed] = useState('');
  const [urlFeed, setUrlFeed] = useState('');
  const [descriptionFeed, setDescriptionFeed] = useState('');
  const [categorieFeed, setCategorieFeed] = useState('');
  const [frequenceMiseAJour, setFrequenceMiseAJour] = useState<'toutes-les-heures' | '6-heures' | 'quotidien'>('6-heures');
  const [chargement, setChargement] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ouvert) {
      const t = setTimeout(() => firstInputRef.current?.focus(), 0);
      return () => clearTimeout(t);
    }
  }, [ouvert]);

  useEffect(() => {
    if (!ouvert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOuvert(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ouvert]);

  const reinitialiser = () => {
    setTitreFeed('');
    setUrlFeed('');
    setDescriptionFeed('');
    setCategorieFeed('');
    setFrequenceMiseAJour('6-heures');
  };

  const soumettre = async (e: React.FormEvent) => {
    e.preventDefault();
    setChargement(true);

    try {
      await onSubmit({
        titreFeed: titreFeed.trim(),
        urlFeed: urlFeed.trim(),
        descriptionFeed: descriptionFeed.trim() || undefined,
        categorieFeed: categorieFeed.trim() || undefined,
        frequenceMiseAJour,
      });

      setOuvert(false);
      reinitialiser();
    } catch (error) {
      console.error('Erreur lors de la création de la source:', error);
      alert('Erreur lors de la création de la source RSS');
    } finally {
      setChargement(false);
    }
  };

  const fermerSurFond = (e: React.MouseEvent) => {
    if (e.target === dialogRef.current) setOuvert(false);
  };

  return (
    <>
      {/* Bouton principal */}
      <button className="btn btn-primary w-full" onClick={() => setOuvert(true)}>
        + Ajouter un flux
      </button>

      {/* Fenêtre modale */}
      {ouvert && (
        <div
          ref={dialogRef}
          onClick={fermerSurFond}
          className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center p-4"
          aria-modal="true"
          role="dialog"
        >
          <div className="card w-full max-w-lg p-4" role="document">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Nouveau flux</h3>
              <button
                className="btn btn-ghost"
                onClick={() => setOuvert(false)}
                aria-label="Fermer la fenêtre"
                title="Fermer"
              >
                ✕
              </button>
            </div>

            {/* Formulaire */}
            <form className="space-y-3" onSubmit={soumettre}>
              <div className="grid gap-3">
                <div>
                  <label className="text-xs text-gray-600">Titre</label>
                  <input
                    ref={firstInputRef}
                    className="input w-full"
                    placeholder='Ex: "Le Monde - Actualités"'
                    value={titreFeed}
                    onChange={e => setTitreFeed(e.target.value)}
                    required
                    disabled={chargement}
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600">URL du flux RSS</label>
                  <input
                    className="input w-full"
                    placeholder="https://…/rss.xml"
                    value={urlFeed}
                    onChange={e => setUrlFeed(e.target.value)}
                    required
                    type="url"
                    disabled={chargement}
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600">Description (optionnel)</label>
                  <textarea
                    className="textarea w-full"
                    rows={3}
                    placeholder="Brève description du flux…"
                    value={descriptionFeed}
                    onChange={e => setDescriptionFeed(e.target.value)}
                    disabled={chargement}
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600">Catégorie / Tag (optionnel)</label>
                  <input
                    className="input w-full"
                    placeholder="Ex: Tech, Sport…"
                    value={categorieFeed}
                    onChange={e => setCategorieFeed(e.target.value)}
                    disabled={chargement}
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600">Fréquence de mise à jour</label>
                  <select
                    className="select w-full"
                    value={frequenceMiseAJour}
                    onChange={e =>
                      setFrequenceMiseAJour(e.target.value as 'toutes-les-heures' | '6-heures' | 'quotidien')
                    }
                    disabled={chargement}
                  >
                    <option value="toutes-les-heures">Toutes les heures</option>
                    <option value="6-heures">Toutes les 6 heures</option>
                    <option value="quotidien">Quotidien</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setOuvert(false);
                    reinitialiser();
                  }}
                  disabled={chargement}
                >
                  Annuler
                </button>
                <button 
                  className="btn btn-primary" 
                  type="submit"
                  disabled={chargement}
                >
                  {chargement ? 'Création...' : 'Créer le flux'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
