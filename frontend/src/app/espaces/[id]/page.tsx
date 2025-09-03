'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { api } from '@/lib/api';
import type { EspaceTravail, SourceDonnees, Article } from '@/lib/types';
import Header from '@/components/Header';
import FeedForm from '@/components/FeedForm';
import ArticleList from '@/components/ArticleList';
import Chat from '@/components/Chat';
import ImportExportModal from '@/components/ImportExportModal';
import { ArrowLeft, Rss, MessageCircle, Upload, Download, RefreshCw, Trash2, UserPlus, Search } from 'lucide-react';

interface Props {
  params: { id: string };
}

// Page détail d'un espace de travail
export default function PageEspaceDetail({ params }: Props) {
  const router = useRouter();
  const { token, utilisateur } = useAuthStore();
  const espaceId = parseInt(params.id);

  const [espace, setEspace] = useState<EspaceTravail | null>(null);
  const [sources, setSources] = useState<SourceDonnees[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [chargement, setChargement] = useState(true);
  const [ongletActif, setOngletActif] = useState<'articles' | 'sources' | 'chat'>('articles');
  
  // Filtres pour les articles
  const [filtres, setFiltres] = useState({
    sourceId: undefined as number | undefined,
    categorie: undefined as string | undefined,
    lu: undefined as boolean | undefined,
    favori: undefined as boolean | undefined,
    recherche: undefined as string | undefined,
  });
  
  // État séparé pour l'input de recherche (debouncing)
  const [rechercheInput, setRechercheInput] = useState('');
  
  // État pour le modal d'import/export
  const [modalImportExportOuvert, setModalImportExportOuvert] = useState(false);

  useEffect(() => {
    if (!token) {
      router.replace('/login');
      return;
    }
    chargerDonnees();
  }, [token, espaceId, router]);

  // Debouncing pour la recherche (500ms)
  useEffect(() => {
    const delai = setTimeout(() => {
      setFiltres(prev => ({
        ...prev,
        recherche: rechercheInput.trim().length >= 2 ? rechercheInput.trim() : undefined
      }));
    }, 500);

    return () => clearTimeout(delai);
  }, [rechercheInput]);

  // Recharger les données quand les filtres changent
  useEffect(() => {
    if (token) {
      chargerDonnees();
    }
  }, [filtres, token]);

  const chargerDonnees = async () => {
    if (!token) return;
    
    try {
      // Charger les informations de l'espace
      const espaceRecupere = await api.obtenirEspace(token, espaceId);
      setEspace(espaceRecupere);
      
      // Charger les sources de l'espace
      const sourcesRecuperees = await api.listerSourcesParEspace(token, espaceId);
      setSources(sourcesRecuperees);
      
      // Charger les articles de l'espace
      const articlesRecuperes = await api.listerArticles(token, {
        espaceId,
        ...filtres
      });
      setArticles(articlesRecuperes);
      
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    } finally {
      setChargement(false);
    }
  };

  const ajouterSource = async (donneesSource: {
    titreFeed: string;
    urlFeed: string;
    descriptionFeed?: string;
    categorieFeed?: string;
  }) => {
    if (!token) return;

    try {
      const nouvelleSource = await api.creerSource(token, {
        espaceId,
        ...donneesSource
      });
      setSources([...sources, nouvelleSource]);
      
      // Actualiser automatiquement la nouvelle source
      await api.actualiserSource(token, nouvelleSource.id);
      
      // Recharger les articles après l'actualisation
      setTimeout(() => chargerDonnees(), 2000);
      
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la source:', error);
      throw error;
    }
  };

  const supprimerSource = async (sourceId: number) => {
    if (!token || !confirm('Supprimer cette source RSS ?')) return;

    try {
      await api.supprimerSource(token, sourceId);
      setSources(sources.filter(s => s.id !== sourceId));
      chargerDonnees(); // Recharger pour supprimer les articles liés
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  const actualiserSource = async (sourceId: number) => {
    if (!token) return;

    try {
      const resultat = await api.actualiserSource(token, sourceId);
      alert(`${resultat.ajoutés} nouveaux articles ajoutés !`);
      chargerDonnees(); // Recharger les articles
    } catch (error) {
      console.error('Erreur lors de l\'actualisation:', error);
      alert('Erreur lors de l\'actualisation de la source');
    }
  };

  const marquerArticleLu = async (articleId: number) => {
    if (!token) return;

    try {
      // Trouver l'article pour connaître son état actuel
      const article = articles.find(a => a.id === articleId);
      if (!article) return;

      console.log('Avant:', article.statutLecture);
      const nouvelEtatLu = !article.statutLecture;
      console.log('Nouveau état:', nouvelEtatLu);
      
      await api.marquerLu(token, articleId, nouvelEtatLu);
      // Mettre à jour localement en basculant l'état
      setArticles(articles.map(a => 
        a.id === articleId ? { ...a, statutLecture: nouvelEtatLu } : a
      ));
      console.log('Marquage réussi');
    } catch (error) {
      console.error('Erreur lors du marquage:', error);
      alert('Erreur: ' + error.message);
    }
  };

  const marquerArticleFavori = async (articleId: number) => {
    if (!token) return;

    try {
      const reponse = await api.marquerFavori(token, articleId);
      console.log('Réponse backend favori:', reponse);
      
      // Mettre à jour avec la réponse du backend
      setArticles(articles.map(a => 
        a.id === articleId ? { ...a, marquerFavori: reponse.estFavori } : a
      ));
    } catch (error) {
      console.error('Erreur lors du marquage favori:', error);
      alert('Erreur: ' + error.message);
    }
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
        <div className="container mx-auto px-6 py-8 relative z-10">
          <div className="flex justify-center items-center h-64">
            <div className="card p-8 text-center">
              <div className="w-12 h-12 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
              <div className="text-white/90 text-lg">Chargement de l'espace...</div>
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
        {/* En-tête avec navigation */}
        <div className="mb-8 animate-fade-in">
          <button 
            onClick={() => router.push('/espaces')}
            className="btn-ghost p-3 rounded-xl mb-4 flex items-center gap-2 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span>Retour aux espaces</span>
          </button>
          
          <div className="card p-6">
            <h1 className="text-4xl font-black text-white mb-2">
              {espace?.nom || (
                <span>
                  Espace <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">#{espaceId}</span>
                </span>
              )}
            </h1>
            {espace?.descriptionEspace && (
              <p className="text-white/70 text-lg">
                {espace.descriptionEspace}
              </p>
            )}
          </div>
        </div>

        {/* Navigation par onglets */}
        <div className="tabs-boxed p-1 mb-8 animate-slide-in">
          <nav className="tabs">
            {(['articles', 'sources', 'chat'] as const).map(onglet => (
              <button
                key={onglet}
                onClick={() => setOngletActif(onglet)}
                className={`tab ${
                  ongletActif === onglet ? 'tab-active' : ''
                } flex items-center gap-2`}
              >
                {onglet === 'articles' && (
                  <>
                    <Rss size={18} />
                    Articles
                  </>
                )}
                {onglet === 'sources' && (
                  <>
                    <Rss size={18} />
                    Sources ({sources.length})
                  </>
                )}
                {onglet === 'chat' && (
                  <>
                    <MessageCircle size={18} />
                    Discussions
                  </>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Contenu des onglets */}
        {ongletActif === 'articles' && (
          <div>
            {/* Barre de recherche et filtres */}
            <div className="card p-6 mb-6">
              {/* Barre de recherche */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
                  <input
                    type="text"
                    placeholder="Rechercher dans les articles..."
                    className="input w-full pl-12"
                    value={rechercheInput}
                    onChange={e => setRechercheInput(e.target.value)}
                  />
                </div>
                {rechercheInput.length > 0 && rechercheInput.length < 2 && (
                  <p className="text-sm text-white/60 mt-2">Tapez au moins 2 caractères pour rechercher</p>
                )}
              </div>
              
              {/* Filtres */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <select
                  value={filtres.sourceId || ''}
                  onChange={e => {
                    const nouveauxFiltres = {
                      ...filtres,
                      sourceId: e.target.value ? parseInt(e.target.value) : undefined
                    };
                    setFiltres(nouveauxFiltres);
                  }}
                  className="select"
                >
                  <option value="">Toutes les sources</option>
                  {sources.map(source => (
                    <option key={source.id} value={source.id}>
                      {source.titreFeed}
                    </option>
                  ))}
                </select>

                <select
                  value={filtres.lu === undefined ? '' : filtres.lu.toString()}
                  onChange={e => {
                    const nouveauxFiltres = {
                      ...filtres,
                      lu: e.target.value === '' ? undefined : e.target.value === 'true'
                    };
                    setFiltres(nouveauxFiltres);
                  }}
                  className="select"
                >
                  <option value="">Tous les articles</option>
                  <option value="false">Articles non lus</option>
                  <option value="true">Articles lus</option>
                </select>

                <select
                  value={filtres.categorie || ''}
                  onChange={e => {
                    const nouveauxFiltres = {
                      ...filtres,
                      categorie: e.target.value || undefined
                    };
                    setFiltres(nouveauxFiltres);
                  }}
                  className="select"
                >
                  <option value="">Toutes les catégories</option>
                  {[...new Set(sources.map(s => s.categorieFeed).filter(Boolean))].map(categorie => (
                    <option key={categorie} value={categorie}>
                      {categorie}
                    </option>
                  ))}
                </select>

                <select
                  value={filtres.favori === undefined ? '' : filtres.favori.toString()}
                  onChange={e => {
                    const nouveauxFiltres = {
                      ...filtres,
                      favori: e.target.value === '' ? undefined : e.target.value === 'true'
                    };
                    setFiltres(nouveauxFiltres);
                  }}
                  className="select"
                >
                  <option value="">Tous les articles</option>
                  <option value="true">Favoris seulement</option>
                  <option value="false">Non favoris</option>
                </select>

              </div>
            </div>

            <ArticleList 
              articles={articles}
              onMarkRead={marquerArticleLu}
              onMarkFavorite={marquerArticleFavori}
            />
          </div>
        )}

        {ongletActif === 'sources' && (
          <div>
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <FeedForm onSubmit={ajouterSource} />
              </div>
              
              <div className="space-y-4">
                <button
                  className="btn-ghost w-full py-3 flex items-center justify-center gap-2 group"
                  onClick={() => setModalImportExportOuvert(true)}
                >
                  <div className="flex items-center gap-2">
                    <Upload size={18} className="group-hover:scale-110 transition-transform" />
                    <Download size={18} className="group-hover:scale-110 transition-transform" />
                  </div>
                  Import/Export
                </button>
                
                {/* Section partage */}
                <div className="card p-4">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <UserPlus size={18} />
                    Partage de l'espace
                  </h3>
                  
                  <div className="mb-4">
                    <label className="text-xs text-white/60 mb-2 block">Inviter par email</label>
                    <div className="flex gap-2">
                      <input 
                        type="email" 
                        placeholder="email@exemple.com"
                        className="input flex-1 text-sm"
                      />
                      <button className="btn-primary px-4 py-2 text-sm">
                        Inviter
                      </button>
                    </div>
                  </div>
                  
                  <div className="text-xs text-white/60">
                    <p className="mb-3">Membres actuels : 1</p>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {utilisateur?.nomComplet?.[0] || 'U'}
                      </div>
                      <span className="text-sm text-white/80">{utilisateur?.adresseEmail}</span>
                      <span className="badge text-xs">Propriétaire</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid gap-6">
              {sources.map((source, index) => (
                <div
                  key={source.id}
                  className="card group hover:scale-105 transition-all duration-300 animate-slide-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-white group-hover:text-violet-300 transition-colors mb-2">
                        {source.titreFeed}
                      </h3>
                      <p className="text-white/60 text-sm mb-2 break-all">
                        {source.urlFeed}
                      </p>
                      {source.descriptionFeed && (
                        <p className="text-white/70 text-sm">
                          {source.descriptionFeed}
                        </p>
                      )}
                      {source.categorieFeed && (
                        <span className="badge mt-2">
                          {source.categorieFeed}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => actualiserSource(source.id)}
                        className="btn-ghost p-2 rounded-lg group/refresh"
                        title="Actualiser la source"
                      >
                        <RefreshCw size={18} className="group-hover/refresh:rotate-180 transition-transform duration-500" />
                      </button>
                      <button
                        onClick={() => supprimerSource(source.id)}
                        className="btn-ghost p-2 rounded-lg text-red-400 hover:text-red-300"
                        title="Supprimer la source"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-xs text-white/50 mt-6 pt-4 border-t border-white/10">
                    <span className="flex items-center gap-1">
                      Statut: <span className="text-white/70">{source.statutSource}</span>
                    </span>
                    <span>
                      Modifié: {new Date(source.dateMiseAJour).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {ongletActif === 'chat' && (
          <Chat espaceId={espaceId} />
        )}
      </div>

      {/* Modal Import/Export */}
      <ImportExportModal
        ouvert={modalImportExportOuvert}
        fermer={() => setModalImportExportOuvert(false)}
        token={token!}
        espaceId={espaceId}
        espaces={[{ id: espaceId, nom: espace?.nom || 'Espace' }]}
        rafraichir={chargerDonnees}
      />
    </div>
  );
}