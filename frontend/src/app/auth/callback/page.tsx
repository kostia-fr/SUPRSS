'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth';

export default function CallbackPage() {
  const router = useRouter();
  const definirToken = useAuthStore((s) => s.definirToken);

  useEffect(() => {
    // Récupère le token depuis l'URL
    const url = new URL(window.location.href);
    const token = url.searchParams.get('token');

    if (token) {
      definirToken(token); 
      router.push('/espaces'); // Redirige après login
    }
  }, [definirToken, router]);

  return <p>Connexion avec Google en cours...</p>;
}
