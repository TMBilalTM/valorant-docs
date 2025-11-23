import { getWeapons } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";
import { FeaturedWeaponCarousel, WeaponRack } from "@/components/weapon-showcase";

export default async function WeaponsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const weapons = await getWeapons(apiLang);
  const sortedWeapons = [...weapons].sort(
    (a, b) => (b.shopData?.cost ?? 0) - (a.shopData?.cost ?? 0)
  );
  const featuredWeapons = sortedWeapons.slice(0, 4);
  const remainingWeapons = sortedWeapons.slice(4);

  const heroCopy = {
    en: "Dissect fire rates, magazine profiles, and price tiers across the whole armory.",
    tr: "Tüm cephanelikteki atış hızlarını, şarjörleri ve fiyat seviyelerini kıyasla.",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050308] py-24 px-4 text-white">
      <RetroGrid opacity="0.02" />
      <Spotlight className="-top-20 right-10" size={520} intensity={0.35} color="255, 70, 85" />
      <Spotlight className="bottom-0 left-0" size={420} intensity={0.25} color="59, 130, 246" />

      <div className="relative z-10 mx-auto mb-16 max-w-5xl text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-neutral-400">VALORANT // {t.weapons.toUpperCase()}</p>
        <h1 className="mt-6 text-5xl font-black md:text-6xl">{t.showcase}</h1>
        <p className="mt-4 text-neutral-300">{heroCopy[langParam]}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs uppercase tracking-[0.4em] text-neutral-400">
          <span className="rounded-full border border-white/10 px-4 py-2">{weapons.length} Units</span>
          <span className="rounded-full border border-white/10 px-4 py-2">Live Specs</span>
          <span className="rounded-full border border-white/10 px-4 py-2">Skin Ready</span>
        </div>
      </div>

      {featuredWeapons.length > 0 && (
        <section className="relative z-10 mx-auto max-w-6xl">
          <FeaturedWeaponCarousel weapons={featuredWeapons} lang={langParam} />
        </section>
      )}

      {remainingWeapons.length > 0 && (
        <section className="relative z-10 mx-auto mt-16 max-w-6xl">
          <WeaponRack weapons={remainingWeapons} lang={langParam} />
        </section>
      )}
    </div>
  );
}
