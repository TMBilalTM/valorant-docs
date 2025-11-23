
import { getCeremonies } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import { GlowCard } from "@/components/ui/glow-card";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";

export default async function CeremoniesPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const ceremonies = await getCeremonies(apiLang);

  const heroCopy = {
    en: "Match-ending callouts like ACE, CLUTCH, and FLAWLESS—now neatly organized.",
    tr: "ACE, CLUTCH, FLAWLESS gibi maç sonu anonslarını düzenli şekilde keşfet.",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black py-24 px-4 text-white">
      <RetroGrid opacity="0.04" />
      <Spotlight className="top-0 right-10" size={420} intensity={0.35} color="255, 70, 85" />

      <div className="relative z-10 mx-auto mb-12 max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-neutral-400">{t.showcase}</p>
        <h1 className="mt-4 text-4xl font-black md:text-5xl">{t.ceremonies}</h1>
        <p className="mt-4 text-neutral-300">{heroCopy[langParam]}</p>
      </div>

      <div className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ceremonies.map((ceremony) => (
          <GlowCard key={ceremony.uuid} className="group">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg font-black text-valorant-red">
                  {ceremony.displayName.charAt(0)}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">Ceremony</p>
                  <h2 className="text-2xl font-bold">{ceremony.displayName}</h2>
                </div>
              </div>
              <p className="text-xs text-neutral-400 break-all">
                {ceremony.assetPath}
              </p>
            </div>
          </GlowCard>
        ))}
      </div>
    </div>
  );
}
