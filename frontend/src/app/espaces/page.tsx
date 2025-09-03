'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { api } from '@/lib/api';
import type { EspaceTravail } from '@/lib/types';
import Header from '@/components/Header';
import { Plus, Calendar, Globe, Lock, X, Sparkles } from 'lucide-react';

export default function PageEspaces() {
  const router = useRouter();
  const { token, utilisateur, recupererProfil } = useAuthStore();
  
  const [espaces, setEspaces] = useState<EspaceTravail[]>([]);
  const [chargement, setChargement] = useState(true);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [nomEspace, setNomEspace] = useState('');
  const [descriptionEspace, setDescriptionEspace] = useState('');

  useEffect(() => {
    if (!token) {
      router.replace('/login');
      return;
    }
    chargerEspaces();
    if (!utilisateur) recupererProfil();
  }, [token, router]);

  const chargerEspaces = async () => {
    if (!token) return;
    try {
      const espacesRecuperes = await api.listerEspaces(token);
      setEspaces(espacesRecuperes);
    } catch (error) {
      console.error('Erreur lors du chargement des espaces:', error);
    } finally {
      setChargement(false);
    }
  };

  const creerNouvelEspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !nomEspace.trim()) return;

    try {
      const nouvelEspace = await api.creerEspace(token, {
        nom: nomEspace,
        description: descriptionEspace || undefined,
        modePartage: false
      });
      setEspaces([...espaces, nouvelEspace]);
      setNomEspace('');
      setDescriptionEspace('');
      setAfficherFormulaire(false);
    } catch (error) {
      console.error('Erreur lors de la création de l\'espace:', error);
      alert('Erreur lors de la création de l\'espace');
    }
  };

  const supprimerEspace = async (espaceId: number) => {
    if (!token || !confirm('Êtes-vous sûr de vouloir supprimer cet espace ?')) return;

    try {
      await api.supprimerEspace(token, espaceId);
      setEspaces(espaces.filter(e => e.id !== espaceId));
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression de l\'espace');
    }
  };

  const naviguerVersEspace = (espaceId: number) => {
    router.push(`/espaces/${espaceId}`);
  };

  if (chargement) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Particules flottantes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        <Header />
        <div className="container mx-auto px-6 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="card p-8 text-center">
              <div className="w-12 h-12 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
              <div className="text-white/90 text-lg">Chargement de vos espaces...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Particules flottantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Cercles de lumière */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <Header />
      
      <div className="container mx-auto px-6 py-8 relative z-10">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="animate-fade-in">
            <h1 className="text-4xl font-black text-white mb-2">
              Mes <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">Espaces</span>
            </h1>
            <p className="text-white/70">
              <span className="inline-flex items-center gap-2">
                <Sparkles size={16} />
                {espaces.length} espace{espaces.length > 1 ? 's' : ''} de travail • Votre veille informationnelle
              </span>
            </p>
          </div>
          <button
            onClick={() => setAfficherFormulaire(!afficherFormulaire)}
            className="btn-primary px-6 py-3 rounded-xl flex items-center gap-2 group animate-slide-in"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            Nouvel Espace
          </button>
        </div>

        {/* Formulaire de création */}
        {afficherFormulaire && (
          <div className="card mb-8 p-6 animate-slide-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Créer un nouvel espace</h3>
              <button
                onClick={() => setAfficherFormulaire(false)}
                className="btn-ghost p-2 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={creerNouvelEspace} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-white/80">
                  Nom de l'espace
                </label>
                <input
                  type="text"
                  value={nomEspace}
                  onChange={e => setNomEspace(e.target.value)}
                  className="input w-full"
                  placeholder="Ex: Actualités Tech, Startup News..."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-white/80">
                  Description (optionnel)
                </label>
                <textarea
                  value={descriptionEspace}
                  onChange={e => setDescriptionEspace(e.target.value)}
                  className="textarea w-full"
                  placeholder="Décrivez l'objectif de cet espace..."
                  rows={3}
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary px-6 py-3">
                  Créer l'espace
                </button>
                <button
                  type="button"
                  onClick={() => setAfficherFormulaire(false)}
                  className="btn-ghost px-6 py-3"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Liste des espaces */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {espaces.map((espace, index) => (
            <div
              key={espace.id}
              className="card group cursor-pointer transform hover:scale-105 transition-all duration-300 animate-slide-in"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => naviguerVersEspace(espace.id)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
                  {espace.nom}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    supprimerEspace(espace.id);
                  }}
                  className="text-white/50 hover:text-red-400 transition-colors p-1"
                  title="Supprimer l'espace"
                >
                  <X size={18} />
                </button>
              </div>
              
              {espace.descriptionEspace && (
                <p className="text-white/70 mb-4 line-clamp-2">
                  {espace.descriptionEspace}
                </p>
              )}
              
              <div className="flex justify-between items-center text-sm text-white/60">
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {new Date(espace.dateCreation).toLocaleDateString('fr-FR')}
                </span>
                <span className="flex items-center gap-1">
                  {espace.modePartage ? (
                    <>
                      <Globe size={14} />
                      Partagé
                    </>
                  ) : (
                    <>
                      <Lock size={14} />
                      Privé
                    </>
                  )}
                </span>
              </div>

              {/* Indicateur hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>

        {/* État vide */}
        {espaces.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <div className="card p-12 max-w-md mx-auto">
              <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sparkles size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Créez votre premier espace
              </h3>
              <p className="text-white/70 mb-8">
                Organisez vos flux RSS en espaces thématiques pour une veille plus efficace
              </p>
              <button
                onClick={() => setAfficherFormulaire(true)}
                className="btn-primary px-8 py-3 rounded-xl"
              >
                Commencer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}