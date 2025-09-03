'use client';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/auth';
import { api } from '@/lib/api';
import { Send, MessageCircle, Users, Clock } from 'lucide-react';

type Message = {
  id: number;
  contenuMessage: string;
  utilisateurId: number;
  espaceId: number;
  dateCreation: string;
  utilisateur?: {
    id: number;
    nomComplet: string;
    adresseEmail: string;
  };
};

export default function Chat({
  espaceId,
}: { espaceId: number }) {
  const { utilisateur, token } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [nouveauMessage, setNouveauMessage] = useState('');
  const [chargement, setChargement] = useState(true);

  // Charger les messages depuis l'API (simulation)
  useEffect(() => {
    const chargerMessages = async () => {
      if (!token) return;
      
      try {
        // Le backend renvoie les messages déjà formatés avec les utilisateurs
        const messages = await api.listerMessages(token, espaceId);
        setMessages(messages);
      } catch (error) {
        console.error('Erreur lors du chargement des messages:', error);
      } finally {
        setChargement(false);
      }
    };

    chargerMessages();
  }, [espaceId, token]);

  const envoyerMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nouveauMessage.trim() || !utilisateur || !token) return;

    try {
      // Envoyer le message via l'API - le backend gère toute la logique
      await api.envoyerMessage(token, espaceId, nouveauMessage.trim());
      
      // Recharger les messages depuis le serveur (source de vérité)
      const messagesRefresh = await api.listerMessages(token, espaceId);
      setMessages(messagesRefresh);
      
      setNouveauMessage('');
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error);
      alert('Erreur lors de l\'envoi du message');
    }
  };

  return (
    <div className="card h-[500px] flex flex-col animate-slide-in">
      {/* En-tête */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
            <MessageCircle size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">Discussion de l'espace</h3>
            <p className="text-white/60 text-sm flex items-center gap-1">
              <Users size={14} />
              {messages.length} message{messages.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {chargement ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
            <div className="text-white/70">Chargement des messages...</div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-to-br from-violet-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={24} className="text-white/50" />
            </div>
            <h4 className="text-white font-medium mb-2">Aucune discussion</h4>
            <p className="text-white/60 text-sm">Soyez le premier à démarrer la conversation !</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={message.id} className="flex gap-3 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {message.utilisateur?.nomComplet?.[0] || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-white text-sm">
                    {message.utilisateur?.nomComplet || 'Utilisateur'}
                  </span>
                  <span className="text-white/50 text-xs flex items-center gap-1">
                    <Clock size={12} />
                    {new Date(message.dateCreation).toLocaleString('fr-FR')}
                  </span>
                </div>
                <div className="bg-white/5 rounded-xl px-4 py-3 border border-white/10">
                  <p className="text-white/90 leading-relaxed">
                    {message.contenuMessage}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Formulaire */}
      <div className="p-6 border-t border-white/10">
        <form onSubmit={envoyerMessage} className="flex gap-3">
          <input
            type="text"
            value={nouveauMessage}
            onChange={e => setNouveauMessage(e.target.value)}
            placeholder="Écrivez votre message..."
            className="input flex-1"
          />
          <button 
            type="submit" 
            className={`btn-primary p-3 rounded-xl transition-all ${
              !nouveauMessage.trim() 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:scale-105'
            }`}
            disabled={!nouveauMessage.trim()}
            title="Envoyer le message"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
