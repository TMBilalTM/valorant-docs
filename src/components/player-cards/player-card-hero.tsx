import { PlayerCard } from "@/types";
import Image from "next/image";

interface PlayerCardHeroProps {
  cards: PlayerCard[];
  copy: {
    tag: string;
    title: string;
    subtitle: string;
    meta: string;
    action: string;
  };
}

const fanTransforms = [
  "-rotate-[8deg] -translate-y-2",
  "rotate-0 translate-y-0",
  "rotate-[8deg] translate-y-2",
];

export function PlayerCardHero({ cards, copy }: PlayerCardHeroProps) {
  const featured = cards.slice(0, 3);

  return (
    <section className="relative overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-[#080311] via-[#04010a] to-black p-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.15),transparent_45%)]" />
      <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.6em] text-violet-300/70">{copy.tag}</p>
          <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">{copy.title}</h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-300">{copy.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.4em] text-neutral-300">
            <span className="rounded-full border border-white/20 px-5 py-2 text-white/80">{copy.meta}</span>
            <span className="rounded-full border border-white/10 px-5 py-2 text-white/70">{copy.action}</span>
          </div>
        </div>

        <div className="relative h-[420px] w-full lg:h-[520px]">
          {featured.map((card, index) => {
            const heroArt = card.largeArt || card.wideArt || card.displayIcon || card.smallArt;
            return (
              <div
                key={card.uuid}
                className={`absolute inset-x-0 mx-auto w-64 origin-bottom rounded-[32px] border border-white/20 bg-gradient-to-b from-white/10 to-black/60 p-4 backdrop-blur ${fanTransforms[index] ?? "rotate-[3deg]"}`}
                style={{
                  zIndex: index + 1,
                  top: `${index * 30}px`,
                }}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={heroArt}
                    alt={card.displayName}
                    fill
                    quality={95}
                    priority={index === 1}
                    sizes="(max-width: 1024px) 60vw, 320px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 text-center text-xs uppercase tracking-[0.3em] text-white/80">{card.displayName}</p>
              </div>
            );
          })}
          <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-white/5" />
        </div>
      </div>
    </section>
  );
}
