
import { getSprays } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import Image from "next/image";
import { GlowCard } from "@/components/ui/glow-card";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";

export default async function SpraysPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const sprays = await getSprays(apiLang);

  // Filter out sprays that don't have any icon to display
  const validSprays = sprays.filter(s => s.fullIcon || s.displayIcon);

  const heroCopy = {
    en: "Tag every wall with contextual sprays, finishers, and animated styles.",
    tr: "Contextual spreyler, bitirişler ve animasyonlu stillerle duvarları imzala.",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black py-24 px-4 text-white">
      <RetroGrid opacity="0.05" />
      <Spotlight className="-top-10 left-16" size={420} intensity={0.35} color="34, 197, 94" />
      <Spotlight className="bottom-0 right-0" size={380} intensity={0.25} color="255, 255, 255" />

      <div className="relative z-10 mx-auto mb-12 max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-neutral-400">{t.showcase}</p>
        <h1 className="mt-4 text-4xl font-black md:text-5xl">{t.sprays}</h1>
        <p className="mt-4 text-neutral-300">{heroCopy[langParam]}</p>
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {validSprays.map((spray) => (
          <GlowCard key={spray.uuid} className="group h-full rounded-3xl">
            <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-2xl border border-white/5 bg-neutral-900">
              <Image
                src={spray.fullIcon || spray.displayIcon!}
                alt={spray.displayName}
                fill
                className="object-contain p-4 transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.4em] text-neutral-500">
                {spray.category?.replace("EAresSprayCategory::", "") || "SPRAY"}
              </p>
              <h2 className="truncate text-sm font-semibold">{spray.displayName}</h2>
            </div>
          </GlowCard>
        ))}
      </div>
    </div>
  );
}
