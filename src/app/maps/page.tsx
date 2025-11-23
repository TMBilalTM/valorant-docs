import { getMaps } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";
import { FeaturedMapShowcase, MapRail } from "@/components/map-showcase";

export default async function MapsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const maps = await getMaps(apiLang);
  const featuredMaps = maps.slice(0, 3);
  const remainingMaps = maps.slice(3);

  const heroCopy = {
    en: "Navigate the atlas with cinematic flyovers, geo readouts, and mission-ready intel.",
    tr: "Sinematik ön izlemeler ve operasyonel istihbaratla Valorant atlasını keşfet.",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#010103] py-24 px-4 text-white">
      <RetroGrid opacity="0.02" />
      <Spotlight className="-top-20 right-10" size={520} intensity={0.35} color="56, 189, 248" />
      <Spotlight className="bottom-10 left-10" size={420} intensity={0.25} color="239, 68, 68" />

      <div className="relative z-10 mx-auto mb-16 max-w-5xl text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-neutral-400">VALORANT // {t.maps.toUpperCase()}</p>
        <h1 className="mt-6 text-5xl font-black md:text-6xl">{t.showcase}</h1>
        <p className="mt-4 text-neutral-300">{heroCopy[langParam]}</p>
        <div className="mt-8 grid gap-4 text-xs uppercase tracking-[0.4em] text-neutral-400 sm:grid-cols-3">
          <span className="rounded-full border border-white/10 px-4 py-2">{maps.length} Maps</span>
          <span className="rounded-full border border-white/10 px-4 py-2">Geo Sync</span>
          <span className="rounded-full border border-white/10 px-4 py-2">Rotation Ready</span>
        </div>
      </div>

      <section className="relative z-10 mx-auto max-w-6xl">
        <FeaturedMapShowcase maps={featuredMaps} />
      </section>

      {remainingMaps.length > 0 && (
        <section className="relative z-10 mx-auto mt-20 max-w-6xl">
          <MapRail maps={remainingMaps} />
        </section>
      )}
    </div>
  );
}
