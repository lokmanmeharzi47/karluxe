'use client';

import React, { useState } from 'react';
import { LuxuryButton } from '@/components/ui/LuxuryButton';
import { sendContactMessageAction } from '@/app/actions/contactAction';
import { User, Phone, Mail, MessageSquare, Send, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Location Véhicule de Prestige');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const res = await sendContactMessageAction({
      name,
      phone,
      email,
      subject,
      message,
    });

    setLoading(false);

    if (res.success) {
      setSubmitted(true);
    } else {
      setErrorMsg(res.error || 'Une erreur est survenue.');
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl p-8 sm:p-12 border border-white/15 bg-[#111111] text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">
            Message envoyé
          </h3>
          <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
            Merci <span className="text-white font-semibold">{name}</span>. Notre conciergerie VIP a bien reçu votre demande et vous contactera dans les plus brefs délais.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 max-w-sm mx-auto text-xs text-white/60 space-y-1">
          <span className="block text-white font-medium">Assistance immédiate</span>
          <span>Pour toute urgence, joignez-nous directement au <a href="https://wa.me/213778612190" target="_blank" rel="noopener noreferrer" className="text-white font-bold underline hover:text-[#25D366]">0778 61 21 90</a>.</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage('');
          }}
          className="text-sm text-[#D4AF37] font-medium hover:underline pt-2 cursor-pointer"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl p-5 sm:p-10 border border-white/10 bg-[#111111] space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="space-y-1.5 pb-4 border-b border-white/10">
        <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
          Envoyez-nous votre demande
        </h3>
        <p className="text-xs text-white/60">
          Remplissez les champs ci-dessous. Notre équipe vous répondra sous 1 heure.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nom & Téléphone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-white/70 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#D4AF37]" /> Nom complet *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Karim Benali"
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-sm text-white focus:outline-none transition-all placeholder:text-white/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-white/70 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> Téléphone *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: 0778 61 21 90"
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-sm text-white focus:outline-none transition-all placeholder:text-white/40"
            />
          </div>
        </div>

        {/* Email & Sujet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-white/70 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> Email (facultatif)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@exemple.com"
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-sm text-white focus:outline-none transition-all placeholder:text-white/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-white/70 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Prestation souhaitée *
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-sm text-white focus:outline-none transition-all cursor-pointer"
            >
              <option value="Location Véhicule de Prestige">Location de véhicule</option>
              <option value="Service Chauffeur Privé VIP">Chauffeur privé</option>
              <option value="Cortège de Mariage & Événement">Cortège de mariage et événement</option>
              <option value="Transfert Aéroport VIP Houari Boumediene">Transfert aéroport Houari Boumediene</option>
              <option value="Location Longue Durée Corporate">Location longue durée entreprise</option>
              <option value="Autre Demande Spécifique">Autre demande</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-white/70 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" /> Votre message ou vos dates *
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Précisez le véhicule souhaité, les dates de votre séjour ou toute demande particulière..."
            className="w-full bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 focus:border-[#D4AF37] rounded-xl p-4 text-base sm:text-sm text-white focus:outline-none transition-all resize-none placeholder:text-white/40 leading-relaxed"
          />
        </div>

        {/* Submit Button */}
        <LuxuryButton
          type="submit"
          variant="gold"
          size="lg"
          className="w-full mt-2"
          disabled={loading}
          icon={loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        >
          {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
        </LuxuryButton>
      </form>
    </div>
  );
};
