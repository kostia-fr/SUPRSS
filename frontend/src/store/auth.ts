'use client';
import { create } from 'zustand';
import { api } from '@/lib/api';
import type { UtilisateurProfil } from '@/lib/types';

// Store d'authentification adapté au backend refactorisé
type StoreAuth = {
  token: string | null;
  utilisateur: UtilisateurProfil | null;
  definirToken: (token: string | null) => void;
  recupererProfil: () => Promise<void>;
  deconnexion: () => void;
};

export const useAuthStore = create<StoreAuth>((set, get) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('jeton_acces') : null,
  utilisateur: null,
  
  definirToken: (token) => {
    if (typeof window !== 'undefined') {
      token ? localStorage.setItem('jeton_acces', token) : localStorage.removeItem('jeton_acces');
    }
    set({ token });
  },
  
  recupererProfil: async () => {
    const token = get().token;
    if (!token) return set({ utilisateur: null });
    try {
      const utilisateur = await api.obtenirProfil(token);
      set({ utilisateur });
    } catch (error) {
      console.error('Erreur lors de la récupération du profil:', error);
      set({ utilisateur: null, token: null });
      if (typeof window !== 'undefined') localStorage.removeItem('jeton_acces');
    }
  },
  
  deconnexion: () => {
    if (typeof window !== 'undefined') localStorage.removeItem('jeton_acces');
    set({ token: null, utilisateur: null });
  }
}));
