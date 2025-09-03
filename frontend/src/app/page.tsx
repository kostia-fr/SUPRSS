'use client';
import { useRouter } from 'next/navigation';
import { ArrowRight, Rss, Filter, Share2, Zap, Shield, Cloud } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Particules flottantes en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Header principal */}
      <header className="relative flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        {/* Logo et titre avec effet de glow */}
        <div className="mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-violet-500 to-pink-500 shadow-2xl animate-float">
            <Rss size={48} className="text-white" />
          </div>
          <h1 className="text-7xl font-black mb-4 text-white">
            SUP<span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">RSS</span>
          </h1>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-violet-400 to-pink-400 rounded-full animate-glow" />
        </div>

        {/* Description */}
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mb-12 leading-relaxed">
          L'agrégateur RSS <span className="font-bold text-violet-300">nouvelle génération</span> pour une veille
          informationnelle <span className="font-bold text-pink-300">intelligente et collaborative</span>
        </p>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button
            className="btn-primary px-8 py-4 text-lg font-bold rounded-3xl flex items-center gap-3 group"
            onClick={() => router.push('/login')}
          >
            Commencer maintenant
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
          </button>
          <button
            className="btn-ghost px-8 py-4 text-lg font-semibold rounded-3xl"
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Découvrir les fonctionnalités
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-8 text-white/80">
          <div className="text-center">
            <div className="text-3xl font-bold text-violet-300">1000+</div>
            <div className="text-sm">Sources RSS</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-300">50k+</div>
            <div className="text-sm">Articles/jour</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-300">99.9%</div>
            <div className="text-sm">Disponibilité</div>
          </div>
        </div>
      </header>

      {/* Section des fonctionnalités */}
      <section id="features" className="relative py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4 text-white">
            Fonctionnalités <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">puissantes</span>
          </h2>
          <p className="text-xl text-center text-white/70 mb-16">
            Tout ce dont vous avez besoin pour une veille efficace
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Carte 1 */}
            <div className="card group hover:scale-105 transition-transform duration-300">
              <div className="mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center">
                  <Rss className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Multi-sources</h3>
              <p className="text-white/70 leading-relaxed">
                Agrégez des centaines de flux RSS en un seul endroit. 
                Import/Export OPML, JSON et CSV supportés.
              </p>
            </div>

            {/* Carte 2 */}
            <div className="card group hover:scale-105 transition-transform duration-300">
              <div className="mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center">
                  <Filter className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Filtrage intelligent</h3>
              <p className="text-white/70 leading-relaxed">
                Filtres avancés par catégorie, source, statut de lecture et favoris. 
                Recherche plein texte instantanée.
              </p>
            </div>

            {/* Carte 3 */}
            <div className="card group hover:scale-105 transition-transform duration-300">
              <div className="mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Share2 className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Collaboration</h3>
              <p className="text-white/70 leading-relaxed">
                Créez des espaces partagés, invitez votre équipe et 
                collaborez en temps réel avec le chat intégré.
              </p>
            </div>

            {/* Carte 4 */}
            <div className="card group hover:scale-105 transition-transform duration-300">
              <div className="mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <Zap className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Temps réel</h3>
              <p className="text-white/70 leading-relaxed">
                Actualisations automatiques, notifications instantanées 
                et synchronisation en temps réel.
              </p>
            </div>

            {/* Carte 5 */}
            <div className="card group hover:scale-105 transition-transform duration-300">
              <div className="mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                  <Shield className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Sécurisé</h3>
              <p className="text-white/70 leading-relaxed">
                Authentification JWT, OAuth2 (Google), permissions granulaires 
                et chiffrement des données.
              </p>
            </div>

            {/* Carte 6 */}
            <div className="card group hover:scale-105 transition-transform duration-300">
              <div className="mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <Cloud className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Cloud-native</h3>
              <p className="text-white/70 leading-relaxed">
                Architecture scalable avec Docker, Redis pour le cache 
                et les jobs asynchrones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative py-24 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card p-12">
            <h2 className="text-4xl font-bold mb-6 text-white">
              Prêt à révolutionner votre veille ?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Rejoignez des milliers d'utilisateurs qui ont choisi SUPRSS
            </p>
            <button
              className="btn-primary px-10 py-4 text-lg font-bold rounded-3xl"
              onClick={() => router.push('/login')}
            >
              Démarrer gratuitement
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-white/50 text-sm">
        <p>© 2024 SUPRSS - Tous droits réservés</p>
      </footer>
    </div>
  );
}
