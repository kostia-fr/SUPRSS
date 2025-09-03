'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'next/navigation';
import { Rss, LogOut, User } from 'lucide-react';

export default function Header() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const utilisateur = useAuthStore((s) => s.utilisateur);
  const token = useAuthStore((s) => s.token);
  const deconnexion = useAuthStore((s) => s.deconnexion);
  const recupererProfil = useAuthStore((s) => s.recupererProfil);
  const router = useRouter();

  // Charger profil si token présent
  useEffect(() => {
    if (!mounted) return;
    if (token && !utilisateur) {
      recupererProfil().catch(() => {});
    }
  }, [mounted, token, utilisateur, recupererProfil]);

  // Déconnexion
  const gererDeconnexion = async () => {
    await deconnexion();
    router.push('/login');
  };

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 card mx-4 my-4 px-6 py-4 animate-fade-in">
      <div className="flex items-center justify-between">
        {/* Logo et titre */}
        <button
          onClick={() => router.push('/espaces')}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Rss size={20} className="text-white" />
          </div>
          <h1 className="text-2xl font-black text-white">
            SUP<span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">RSS</span>
          </h1>
        </button>

        {/* Actions utilisateur */}
        <div className="flex items-center gap-4">
          {/* Profil utilisateur */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <span className="hidden sm:inline text-white/80 text-sm font-medium">
              {utilisateur?.adresseEmail ?? ''}
            </span>
          </div>

          {/* Bouton déconnexion */}
          <button
            onClick={gererDeconnexion}
            className="btn-ghost p-3 rounded-xl group flex items-center gap-2"
            title="Se déconnecter"
          >
            <LogOut size={18} className="text-white/70 group-hover:text-white transition-colors" />
            <span className="hidden sm:inline text-sm font-medium text-white/70 group-hover:text-white transition-colors">
              Déconnexion
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
