
import { getLevelBorders } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import Image from "next/image";
import { GlowCard } from "@/components/ui/glow-card";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";

export default async function LevelBordersPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const levelBorders = await getLevelBorders(apiLang);

  const heroCopy = {
    en: "Track your account prestige with every milestone ring unlocked.",
    tr: "Tüm aşama halkalarıyla hesap prestijini takip et.",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black py-24 px-4 text-white">
      <RetroGrid opacity="0.05" />
      <Spotlight className="top-10 left-0" size={380} intensity={0.35} color="59, 130, 246" />

      <div className="relative z-10 mx-auto mb-12 max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-neutral-400">{t.showcase}</p>
        <h1 className="mt-4 text-4xl font-black md:text-5xl">{t.levelBorders}</h1>
        <p className="mt-4 text-neutral-300">{heroCopy[langParam]}</p>
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {levelBorders.map((border) => (
          <GlowCard key={border.uuid} className="group">
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="relative h-28 w-28">
                <Image
                  src={border.levelNumberAppearance}
                  alt={border.displayName}
                  fill
                  className="object-contain transition duration-500 group-hover:scale-110"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Level {border.startingLevel}</p>
                <h2 className="mt-1 text-lg font-semibold">{border.displayName}</h2>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </div>
  );
}
