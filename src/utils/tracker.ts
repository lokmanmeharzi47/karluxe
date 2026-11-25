// Envoi des demandes vers Cars Tracker (suivi centralisé des demandes).
// Ne bloque et ne fait jamais échouer le parcours client : en cas de
// problème, l'erreur est seulement journalisée.
//
// Variables d'environnement (si absentes, l'envoi est simplement ignoré) :
//   TRACKER_URL       https://<tracker>/api/ingest
//   TRACKER_SITE_KEY  clé générée par scripts/create-site-key.mjs côté tracker

export type TrackerLead = {
  /** Identifiant de la demande sur le site : évite les doublons en cas de renvoi. */
  external_ref: string;
  kind: 'reservation' | 'pack' | 'contact';
  customer: { name: string; phone: string; email?: string; city?: string };
  /** Nom de l'agence propriétaire du véhicule (cars.agent_name). */
  agency?: string;
  vehicle?: { ref?: string; name?: string; photo_url?: string };
  pickup_date?: string;
  return_date?: string;
  total_days?: number;
  pickup_location?: string;
  amount_dzd?: number;
  amount_display?: string;
  payment_method?: string;
  message?: string;
  notes?: string;
  details?: Record<string, string | number | boolean | null>;
};

const ATTEMPTS = 2;

export async function sendToTracker(lead: TrackerLead): Promise<boolean> {
  const url = process.env.TRACKER_URL;
  const key = process.env.TRACKER_SITE_KEY;
  if (!url || !key) return false;

  const body = JSON.stringify({ ...lead, submitted_at: new Date().toISOString() });

  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body,
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) return true;
      // 4xx : inutile de réessayer (clé ou données refusées).
      if (res.status < 500) {
        console.error('[tracker] refusé', res.status, (await res.text().catch(() => '')).slice(0, 300));
        return false;
      }
      console.warn(`[tracker] erreur ${res.status} (essai ${attempt}/${ATTEMPTS})`);
    } catch (err) {
      console.warn(`[tracker] réseau (essai ${attempt}/${ATTEMPTS})`, err instanceof Error ? err.message : err);
    }
  }
  return false;
}

/** Garde une URL d'image seulement si elle est absolue. */
export function absoluteUrl(value: unknown): string | undefined {
  return typeof value === 'string' && /^https?:\/\//i.test(value) ? value : undefined;
}
