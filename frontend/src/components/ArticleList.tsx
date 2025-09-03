'use client';
import { fmtDate } from '@/lib/utils';
import type { Article } from '@/lib/types';
import { Heart, ExternalLink, Calendar, Tag, Eye, EyeOff, Sparkles } from 'lucide-react';

export default function ArticleList({
  articles, onMarkRead, onMarkFavorite
}: { 
  articles: Article[]; 
  onMarkRead: (articleId: number) => Promise<void>;
  onMarkFavorite: (articleId: number) => Promise<void>;
}) {
  // Actions pour marquer les articles
  const marquerLu = async (article: Article) => {
    await onMarkRead(article.id);
  };

  const basculerFavori = async (article: Article) => {
    await onMarkFavorite(article.id);
  };

  if (articles.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="card p-12 max-w-md mx-auto">
          <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sparkles size={32} className="text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Aucun article trouvé
          </h3>
          <p className="text-white/70">
            Essayez de modifier vos filtres ou ajoutez de nouvelles sources RSS
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Liste des articles */}
      {articles.map((article, index) => (
        <article 
          key={article.id} 
          className="card group hover:scale-105 transition-all duration-300 animate-slide-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {/* En-tête de l'article */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 flex-wrap">
              {/* Statut de lecture */}
              <button 
                onClick={() => marquerLu(article)}
                className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                  article.statutLecture 
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30 hover:bg-green-500/30' 
                    : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 hover:bg-yellow-500/30'
                }`}
                title={article.statutLecture ? 'Marquer comme non lu' : 'Marquer comme lu'}
              >
                {article.statutLecture ? <Eye size={14} /> : <EyeOff size={14} />}
                {article.statutLecture ? 'Lu' : 'Non lu'}
              </button>
              
              {/* Source */}
              {article.sourceDonnees && (
                <span className="badge flex items-center gap-1">
                  <Tag size={12} />
                  {article.sourceDonnees.titreFeed}
                </span>
              )}
              
              {/* Catégorie */}
              {article.sourceDonnees?.categorieFeed && (
                <span className="badge flex items-center gap-1">
                  {article.sourceDonnees.categorieFeed}
                </span>
              )}
            </div>
            
            {/* Date */}
            <span className="flex items-center gap-1 text-xs text-white/50">
              <Calendar size={12} />
              {fmtDate(article.datePublication)}
            </span>
          </div>
          
          {/* Titre de l'article */}
          <a 
            href={article.urlArticle} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block group/link"
          >
            <h3 className="font-bold text-xl text-white group-hover/link:text-violet-300 transition-colors mb-3 flex items-start gap-2">
              <span className="flex-1">{article.titreArticle}</span>
              <ExternalLink size={16} className="mt-1 opacity-0 group-hover/link:opacity-100 transition-opacity flex-shrink-0" />
            </h3>
          </a>
          
          {/* Résumé */}
          {article.resumeArticle && (
            <p className="text-white/70 leading-relaxed mb-6 line-clamp-3">
              {article.resumeArticle}
            </p>
          )}
          
          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button 
              onClick={() => basculerFavori(article)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                article.marquerFavori 
                  ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30 hover:bg-pink-500/30' 
                  : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80'
              }`}
            >
              <Heart 
                size={16} 
                className={`transition-all ${
                  article.marquerFavori ? 'fill-current scale-110' : ''
                }`} 
              />
              {article.marquerFavori ? 'Favori' : 'Ajouter aux favoris'}
            </button>
            
            {article.marquerFavori && (
              <span className="flex items-center gap-1 text-pink-300 text-sm">
                <Heart size={14} className="fill-current" />
                Favori
              </span>
            )}
          </div>

          {/* Indicateur hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity pointer-events-none" />
        </article>
      ))}
    </div>
  );
}
