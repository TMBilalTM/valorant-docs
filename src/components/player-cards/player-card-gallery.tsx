"use client";

import { PlayerCard } from "@/types";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Layers } from "lucide-react";

interface PlayerCardGalleryProps {
  cards: PlayerCard[];
  copy: {
    searchPlaceholder: string;
    filters: ReadonlyArray<{
      id: FilterKey;
      label: string;
      description: string;
    }>;
    empty: string;
    previewTitle: string;
    previewSubtitle: string;
    cinematicTag: string;
    baseTag: string;
  };
}

type FilterKey = "all" | "cinematic" | "portrait" | "minimal";

const filterMap: Record<FilterKey, (card: PlayerCard) => boolean> = {
  all: () => true,
  cinematic: (card) => Boolean(card.wideArt),
  portrait: (card) => Boolean(card.largeArt && !card.wideArt),
  minimal: (card) => !card.largeArt && !card.wideArt,
};

const artForCard = (card: PlayerCard) => card.largeArt || card.wideArt || card.displayIcon || card.smallArt;

export function PlayerCardGallery({ cards, copy }: PlayerCardGalleryProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [focus, setFocus] = useState<PlayerCard | null>(cards[0] ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      const matchesQuery = card.displayName.toLowerCase().includes(q);
      const matchesFilter = filterMap[filter](card);
      return matchesQuery && matchesFilter;
    });
  }, [cards, filter, query]);

  useEffect(() => {
    if (!focus || !filtered.includes(focus)) {
      setFocus(filtered[0] ?? null);
    }
  }, [filtered, focus]);

  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">
      <div>
        <div className="flex flex-col gap-4 rounded-[32px] border border-white/10 bg-white/5 p-5 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full rounded-2xl border border-white/10 bg-black/40 py-3 pl-12 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-white/40 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {copy.filters.map((item) => {
              const isActive = item.id === filter;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                    isActive
                      ? "border-white bg-white/10 text-white"
                      : "border-white/20 text-neutral-300 hover:border-white/60 hover:text-white"
                  }`}
                >
                  <Layers className="h-3 w-3" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-sm text-neutral-400">
          {copy.filters.find((item) => item.id === filter)?.description}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.length === 0 && (
            <div className="col-span-full rounded-3xl border border-white/10 bg-black/40 p-6 text-center text-neutral-400">
              {copy.empty}
            </div>
          )}

          {filtered.map((card) => {
            const art = artForCard(card);
            const isFocus = focus?.uuid === card.uuid;
            return (
              <button
                key={card.uuid}
                type="button"
                onClick={() => setFocus(card)}
                className={`group relative overflow-hidden rounded-3xl border p-4 text-left transition focus:outline-none ${
                  isFocus ? "border-white/50 bg-white/5" : "border-white/10 bg-black/40 hover:border-white/30"
                }`}
              >
                <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-black/40">
                  {art && (
                    <Image
                      src={art}
                      alt={card.displayName}
                      fill
                      quality={92}
                      loading="lazy"
                      sizes="(max-width: 640px) 80vw, (max-width: 1280px) 33vw, 20vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                  {card.themeUuid ? copy.cinematicTag : copy.baseTag}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">{card.displayName}</h3>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-white/5 to-black/60 p-6 lg:sticky lg:top-24 self-start">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-neutral-400">
          <Sparkles className="h-4 w-4" />
          {copy.previewTitle}
        </div>
        <p className="mt-2 text-sm text-neutral-400">{copy.previewSubtitle}</p>

        <div className="relative mt-6 overflow-hidden rounded-[32px] border border-white/10 bg-black/40 p-6">
          <AnimatePresence mode="wait">
            {focus && (
              <motion.div
                key={focus.uuid}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4"
              >
                <div className="relative mx-auto aspect-[3/4] w-72 overflow-hidden rounded-3xl">
                  {artForCard(focus) && (
                    <Image
                      src={artForCard(focus)!}
                      alt={focus.displayName}
                      fill
                      quality={100}
                      priority
                      sizes="288px"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.4em] text-neutral-400">{focus.assetPath.split("/").pop()}</p>
                  <h3 className="mt-2 text-3xl font-black">{focus.displayName}</h3>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
