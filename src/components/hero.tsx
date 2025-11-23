"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { dictionary } from "@/lib/dictionary";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Marquee } from "@/components/ui/marquee";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";
import { GlowCard } from "@/components/ui/glow-card";

const copy = {
  en: {
    tagline: "Live intel from the Valorant API",
    secondaryCta: "Browse agents",
    cards: {
      agents: "Ability breakdowns & portraits",
      maps: "Lineups, callouts and sizes",
      weapons: "Skins, stats and VP pricing",
    },
  },
  tr: {
    tagline: "Valorant API'den canlı akış",
    secondaryCta: "Ajanlara göz at",
    cards: {
      agents: "Yetenek detayları ve portreler",
      maps: "Lineup noktaları ve boyutlar",
      weapons: "Skinler, istatistik ve VP maliyetleri",
    },
  },
};

export function Hero() {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") === "en" ? "en" : "tr";
  const t = dictionary[lang];
  const localeCopy = copy[lang];
  const exploreLabel = lang === "en" ? "Explore →" : "Keşfet →";

  const marqueeItems = [
    t.agents,
    t.maps,
    t.weapons,
    t.playerCards,
    t.levelBorders,
    t.sprays,
  ];

  const quickLinks = [
    {
      title: t.agents,
      description: localeCopy.cards.agents,
      href: `/agents?lang=${lang}`,
      glow: "rgba(236, 72, 153, 0.35)",
    },
    {
      title: t.maps,
      description: localeCopy.cards.maps,
      href: `/maps?lang=${lang}`,
      glow: "rgba(59, 130, 246, 0.35)",
    },
    {
      title: t.weapons,
      description: localeCopy.cards.weapons,
      href: `/weapons?lang=${lang}`,
      glow: "rgba(249, 115, 22, 0.35)",
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-neutral-950/80 px-6 py-20 text-white shadow-[0_25px_80px_rgba(0,0,0,0.55)]">
      <RetroGrid opacity="0.08" />
      <Spotlight className="-top-20 -left-10" size={520} intensity={0.45} color="255, 70, 85" />
      <Spotlight className="bottom-0 right-0" size={420} intensity={0.35} color="59, 130, 246" />

      <div className="mx-auto flex max-w-5xl flex-col gap-10 text-center">
        <div className="space-y-6">
          <p className="mx-auto w-fit rounded-full border border-white/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-neutral-400">
            {localeCopy.tagline}
          </p>
          <div className="space-y-4">
            <h1 className="text-3xl font-black tracking-tight text-white md:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mx-auto max-w-2xl text-base text-neutral-300 md:text-lg">
              {t.heroDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href={`/weapons?lang=${lang}`}>
              <ShimmerButton>
                {t.weapons}
              </ShimmerButton>
            </Link>
            <Link
              href={`/agents?lang=${lang}`}
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40"
            >
              {localeCopy.secondaryCta}
            </Link>
          </div>
        </div>

        <Marquee items={marqueeItems} className="border-t border-b border-white/10 py-3" speed={35} />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((card) => (
            <Link key={card.title} href={card.href}>
              <GlowCard glowColor={card.glow}>
                <div className="flex flex-col items-start gap-3">
                  <p className="text-sm uppercase tracking-widest text-neutral-400">
                    {t.showcase}
                  </p>
                  <h3 className="text-2xl font-bold">{card.title}</h3>
                  <p className="text-sm text-neutral-400">{card.description}</p>
                  <span className="text-sm font-semibold text-valorant-red">{exploreLabel}</span>
                </div>
              </GlowCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
