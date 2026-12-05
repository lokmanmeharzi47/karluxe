'use client';

import React, { useState, useEffect } from 'react';
import { useBookingStore } from '@/store/useBookingStore';
import { eurToExactDzd } from '@/store/useCurrencyStore';
import { createBookingAction } from '@/app/actions/bookingActions';
import { LuxuryButton } from '@/components/ui/LuxuryButton';
import { CheckCircle2, Loader2, ArrowRight, DollarSign, CreditCard, MapPin } from 'lucide-react';
import wilayaCommunesData from '@/data/wilayaCommunes.json';

export const StepPayment: React.FC = () => {
  const {
    selectedCar,
    pickupDate,
    dropoffDate,
    customerName,
    customerEmail,
    customerPhone,
    setCustomerInfo,
  } = useBookingStore();

  const wilayaKeys = Object.keys(wilayaCommunesData);
  const defaultWilaya =
    wilayaKeys.find((w) => w.includes('16') || w.includes('الجزائر')) ||
    wilayaKeys[0] ||
    '16 ~ الجزائر';

  const [selectedWilaya, setSelectedWilaya] = useState<string>(defaultWilaya);
  const [communesList, setCommunesList] = useState<string[]>(
    (wilayaCommunesData as Record<string, string[]>)[defaultWilaya] || []
  );
  const [selectedCommune, setSelectedCommune] = useState<string>(
    ((wilayaCommunesData as Record<string, string[]>)[defaultWilaya] || [])[0] || ''
  );

  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'check'>('cash');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    const list = (wilayaCommunesData as Record<string, string[]>)[selectedWilaya] || [];
    setCommunesList(list);
    if (list.length > 0) {
      setSelectedCommune(list[0]);
    } else {
      setSelectedCommune('');
    }
  }, [selectedWilaya]);

  const calculateDays = () => {
    if (!pickupDate || !dropoffDate) return 1;
    const [y1, m1, d1] = pickupDate.split('-').map(Number);
    const [y2, m2, d2] = dropoffDate.split('-').map(Number);
    const start = new Date(y1, m1 - 1, d1).getTime();
    const end = new Date(y2, m2 - 1, d2).getTime();
    const diff = Math.round((end - start) / (1000 * 3600 * 24));
    return Math.max(1, diff || 1);
  };

  const days = calculateDays();
  const dailyRateDzd = selectedCar ? eurToExactDzd(selectedCar.daily_rate) : 15000;
  const totalAmountDzd = dailyRateDzd * days;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCar) {
      setErrorMsg('Veuillez sélectionner un véhicule avant de confirmer la réservation.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const res = await createBookingAction({
      carId: selectedCar.id,
      customerName,
      customerPhone,
      customerEmail,
      pickupDate,
      dropoffDate,
      wilaya: selectedWilaya,
      commune: selectedCommune,
      notes,
      paymentMethod,
      totalAmount: totalAmountDzd,
    });

    setLoading(false);

    if (res.success && res.bookingCode) {
      setConfirmedCode(res.bookingCode);
    } else {
      setErrorMsg(res.error || 'Échec de la réservation');
    }
  };

  if (confirmedCode) {
    return (
      <div className="rounded-2xl p-6 sm:p-10 border border-white/15 text-center space-y-5 bg-[#111111]">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
          <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
        </div>

        <h3 className="text-xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
          Réservation Confirmée !
        </h3>

        <p className="text-xs sm:text-sm text-white/60 max-w-md mx-auto leading-relaxed">
          Votre demande pour <span className="text-white font-semibold">{selectedCar?.title}</span> a bien été enregistrée pour une prise en charge à {selectedCommune} ({selectedWilaya}).
        </p>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 inline-block">
          <span className="text-sm text-white/50 block">
            Code de Référence
          </span>
          <span className="text-xl sm:text-2xl font-bold text-[#D4AF37] tracking-widest">
            {confirmedCode}
          </span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h3 className="text-lg sm:text-2xl font-semibold tracking-[-0.02em] text-white">
          Vos coordonnées
        </h3>
        <p className="text-xs text-white/60 mt-1">
          Renseignez vos coordonnées : un conseiller vous recontacte rapidement pour confirmer la remise du véhicule.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      <div className="space-y-4">
        {/* Nom complet */}
        <div>
          <label
            htmlFor="booking-customer-name"
            className="text-sm font-medium text-white/70 block mb-1.5 text-left"
          >
            Nom et prénom *
          </label>
          <input
            id="booking-customer-name"
            type="text"
            required
            autoComplete="name"
            value={customerName}
            onChange={(e) => setCustomerInfo(e.target.value, customerEmail, customerPhone)}
            placeholder="Ex : Karim Benali"
            className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Numéro de téléphone */}
        <div>
          <label
            htmlFor="booking-customer-phone"
            className="text-sm font-medium text-white/70 block mb-1.5 text-left"
          >
            Téléphone (WhatsApp de préférence) *
          </label>
          <input
            id="booking-customer-phone"
            type="tel"
            required
            autoComplete="tel"
            value={customerPhone}
            onChange={(e) => setCustomerInfo(customerName, customerEmail, e.target.value)}
            placeholder="0555 00 00 00"
            className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Email (facultatif) */}
        <div>
          <label
            htmlFor="booking-customer-email"
            className="text-sm font-medium text-white/70 block mb-1.5 text-left"
          >
            Email (facultatif)
          </label>
          <input
            id="booking-customer-email"
            type="email"
            autoComplete="email"
            value={customerEmail}
            onChange={(e) => setCustomerInfo(customerName, e.target.value, customerPhone)}
            placeholder="contact@exemple.com"
            className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Wilaya et Commune Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div>
            <label
              htmlFor="booking-wilaya"
              className="text-sm font-medium text-white/70 mb-1.5 text-left flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Wilaya
            </label>
            <select
              id="booking-wilaya"
              value={selectedWilaya}
              onChange={(e) => setSelectedWilaya(e.target.value)}
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white focus:outline-none focus:border-[#D4AF37]"
            >
              {wilayaKeys.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-commune"
              className="text-sm font-medium text-white/70 mb-1.5 text-left flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Commune
            </label>
            <select
              id="booking-commune"
              value={selectedCommune}
              onChange={(e) => setSelectedCommune(e.target.value)}
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white focus:outline-none focus:border-[#D4AF37]"
            >
              {communesList.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Remarques supplémentaires */}
        <div>
          <label
            htmlFor="booking-notes"
            className="text-sm font-medium text-white/70 block mb-1.5 text-left"
          >
            Précisions : vol aéroport, heure ou adresse (facultatif)
          </label>
          <textarea
            id="booking-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Numéro de vol, heure souhaitée ou adresse de livraison..."
            className="w-full bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Méthode de règlement */}
        <div className="pt-1">
          <span className="text-sm font-medium text-white/70 block mb-2 text-left">
            Mode de règlement à la remise
          </span>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setPaymentMethod('cash')}
              className={`min-h-[68px] p-3.5 sm:p-4 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                paymentMethod === 'cash'
                  ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]'
                  : 'bg-[#0a0a0a] border-white/10 text-white/80 hover:border-white/20'
              }`}
            >
              <DollarSign className="w-5 h-5" />
              <span className="text-[15px] font-semibold">Espèces</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('check')}
              className={`min-h-[68px] p-3.5 sm:p-4 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                paymentMethod === 'check'
                  ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]'
                  : 'bg-[#0a0a0a] border-white/10 text-white/80 hover:border-white/20'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span className="text-[15px] font-semibold">Chèque / Carte</span>
            </button>
          </div>
        </div>
      </div>

      {/* Submit Button + Reassurance */}
      <div className="space-y-2.5 pt-2">
        <LuxuryButton
          variant="gold"
          size="lg"
          className="w-full"
          type="submit"
          disabled={loading}
          icon={
            loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <ArrowRight className="w-5 h-5" />
            )
          }
        >
          {loading
            ? 'Enregistrement...'
            : `Confirmer (${totalAmountDzd.toLocaleString('fr-DZ')} DA)`}
        </LuxuryButton>

        <p className="text-[11px] text-center text-white/60">
          Gratuit, sans paiement en ligne · Confirmation rapide par téléphone ou WhatsApp
        </p>
      </div>
    </form>
  );
};
