'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { api } from '@/lib/api';
import { FcGoogle } from 'react-icons/fc';
import { Rss, Mail, Lock, ArrowLeft } from 'lucide-react';

// Page de connexion avec nouveau design glassmorphique
export default function PageConnexion() {
  const router = useRouter();
  const token = useAuthStore(s => s.token);
  const definirToken = useAuthStore(s => s.definirToken);
  const recupererProfil = useAuthStore(s => s.recupererProfil);

  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [chargement, setChargement] = useState(false);

  useEffect(() => { 
    if (token) router.replace('/espaces'); 
  }, [token, router]);

  // Connexion utilisateur
  const effectuerConnexion = async (e: React.FormEvent) => {
    e.preventDefault();
    setChargement(true);
    try {
      const reponse = await api.connecterUtilisateur(email, motDePasse);
      definirToken(reponse.jeton_acces);
      await recupererProfil();
      router.replace('/espaces');
    } catch (error) {
      console.error('Erreur de connexion:', error);
      alert('Erreur de connexion. Vérifiez vos identifiants.');
    } finally {
      setChargement(false);
    }
  };

  // Inscription puis connexion automatique
  const effectuerInscription = async (e: React.FormEvent) => {
    e.preventDefault();
    setChargement(true);
    try {
      await api.inscrireUtilisateur(email, motDePasse, 'Nouvel utilisateur');
      await effectuerConnexion(e);
    } catch (error: any) {
      console.error('Erreur d\'inscription:', error);
      const message = error.message || error.toString();
      alert(`Erreur d'inscription: ${message}`);
    } finally {
      setChargement(false);
    }
  };

  // Connexion Google OAuth
  const connexionGoogle = () => {
    const base = process.env.NEXT_PUBLIC_API_URL!;
    window.location.href = `${base}/api/v1/securite/google`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Particules flottantes en arrière-plan */}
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

      {/* Cercles de lumière en arrière-plan */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      {/* Bouton retour */}
      <button
        onClick={() => router.push('/')}
        className="absolute top-8 left-8 btn-ghost rounded-full p-3 group"
      >
        <ArrowLeft className="text-white group-hover:-translate-x-1 transition-transform" size={24} />
      </button>
      
      <div className="w-full max-w-md z-10">
        {/* Logo et titre */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-3xl bg-gradient-to-br from-violet-500 to-pink-500 shadow-2xl animate-float">
            <Rss size={40} className="text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-2">
            Bienvenue sur <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">SUPRSS</span>
          </h2>
          <p className="text-white/70">
            Votre veille informationnelle commence ici
          </p>
        </div>

        {/* Formulaire glassmorphique */}
        <div className="card p-8 animate-slide-in">
          <form onSubmit={effectuerConnexion}>
            <div className="space-y-6">
              {/* Champ email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <Mail size={16} /> Adresse email
                </label>
                <input
                  className="input"
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  disabled={chargement}
                />
              </div>

              {/* Champ mot de passe */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <Lock size={16} /> Mot de passe
                </label>
                <input
                  className="input"
                  type="password"
                  placeholder="••••••••"
                  value={motDePasse}
                  onChange={e => setMotDePasse(e.target.value)}
                  required
                  disabled={chargement}
                />
              </div>

              {/* Boutons */}
              <div className="space-y-3">
                <button 
                  className="btn-primary w-full py-3 font-bold text-base" 
                  type="submit" 
                  disabled={chargement}
                >
                  {chargement ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Connexion...
                    </div>
                  ) : (
                    'Se connecter'
                  )}
                </button>

                <button 
                  className="btn-ghost w-full py-3 font-semibold" 
                  type="button" 
                  onClick={effectuerInscription} 
                  disabled={chargement}
                >
                  Créer un compte
                </button>
              </div>
            </div>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 text-white/60 bg-transparent">Ou continuer avec</span>
            </div>
          </div>

          {/* OAuth */}
          <button
            className="btn w-full py-3 flex items-center gap-3 justify-center group hover:scale-105 transition-transform"
            onClick={connexionGoogle}
            disabled={chargement}
          >
            <FcGoogle size={24} className="group-hover:rotate-12 transition-transform" />
            <span className="font-semibold">Google</span>
          </button>

          {/* Info sécurité */}
          <p className="text-xs text-center text-white/40 mt-6">
            🔒 Connexion sécurisée avec authentification JWT
          </p>
        </div>

        {/* Lien vers accueil */}
        <p className="text-center text-white/50 text-sm mt-6">
          <button 
            onClick={() => router.push('/')} 
            className="hover:text-white/70 transition-colors"
          >
            Retour à l'accueil
          </button>
        </p>
      </div>
    </div>
  );
}