/** Squelette affiché immédiatement pendant le chargement d'une fiche véhicule. */
export default function Loading() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-20 sm:pt-28 pb-24" aria-busy="true" aria-label="Chargement">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 animate-pulse">
        <div className="h-4 w-48 rounded-full bg-white/[0.06]" />
        <div className="mt-6 h-4 w-40 rounded-full bg-white/[0.06]" />
        <div className="mt-3 h-9 w-64 max-w-full rounded-xl bg-white/[0.08]" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div className="aspect-[4/3] sm:aspect-[3/2] rounded-2xl bg-white/[0.05]" />
          <div className="h-80 rounded-2xl border border-white/[0.06] bg-[#111111]" />
        </div>
      </div>
    </div>
  );
}
