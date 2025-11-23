"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { Map } from "@/types";
import { cn } from "@/lib/utils";

interface FeaturedMapShowcaseProps {
  maps: Map[];
}

export function FeaturedMapShowcase({ maps }: FeaturedMapShowcaseProps) {
  return (
    <div className="space-y-10">
      {maps.map((map, index) => (
        <article
          key={map.uuid}
          className={cn(
            "group grid items-center gap-10 overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-r p-10",
            "from-black via-black/60 to-black",
            "md:grid-cols-[1.2fr_1fr]"
          )}
        >
          <div className="relative z-10 space-y-4 text-white">
            <p className="text-xs uppercase tracking-[0.5em] text-neutral-400">
              {String(index + 1).padStart(2, "0")} · Atlas
            </p>
            <h2 className="text-4xl font-black md:text-5xl">{map.displayName}</h2>
            <p className="text-sm text-neutral-300">
              {map.coordinates || "Coordinates classified"}
            </p>
            <p className="max-w-xl text-neutral-300">
              {map.displayIcon ? "Tactical overview ready." : "Explore the drops and spike sites."}
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-neutral-400">
              <span className="rounded-full border border-white/10 px-4 py-1 tracking-[0.3em]">
                {map.mapUrl?.slice(1) || "VALORANT"}
              </span>
              <span className="rounded-full border border-white/10 px-4 py-1 tracking-[0.3em]">
                {map.xMultiplier && map.yMultiplier ? "Geo Synced" : "Recon Mode"}
              </span>
            </div>
          </div>

          <div className="relative aspect-square w-full overflow-hidden rounded-[32px] border border-white/10">
            <Image
              src={map.splash}
              alt={map.displayName}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 40vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-xs tracking-[0.4em] text-neutral-300">SPLASH</p>
              <p className="text-2xl font-semibold">{map.displayName}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

interface MapRailProps {
  maps: Map[];
}

export function MapRail({ maps }: MapRailProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  useEffect(() => {
    const updateConstraints = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const viewportWidth = viewportRef.current.offsetWidth;
      const scrollWidth = trackRef.current.scrollWidth;
      const maxDrag = Math.max(scrollWidth - viewportWidth, 0);
      setConstraints({ left: -maxDrag, right: 0 });
      if (x.get() < -maxDrag) {
        x.set(-maxDrag);
      }
    };

    updateConstraints();
    window.addEventListener("resize", updateConstraints);
    return () => window.removeEventListener("resize", updateConstraints);
  }, [maps.length, x]);

  useEffect(() => {
    const unsubscribe = x.on("change", (latest) => {
      setIsAtStart(latest >= constraints.right);
      setIsAtEnd(latest <= constraints.left);
    });
    return () => unsubscribe();
  }, [constraints.left, constraints.right, x]);

  const shift = (direction: "prev" | "next") => {
    if (!viewportRef.current) return;
    const delta = viewportRef.current.offsetWidth * 0.8;
    let target = x.get() + (direction === "next" ? -delta : delta);
    target = Math.min(target, constraints.right);
    target = Math.max(target, constraints.left);
    animate(x, target, { duration: 0.45, ease: "easeOut" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-white">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-neutral-400">Global Rotation</p>
          <h3 className="text-2xl font-bold">Mission-ready blueprints</h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => shift("prev")}
            disabled={isAtStart}
            className="rounded-full border border-white/10 p-2 text-xs uppercase tracking-[0.3em] text-neutral-300 transition hover:border-white/40 disabled:opacity-40"
            aria-label="Previous maps"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => shift("next")}
            disabled={isAtEnd}
            className="rounded-full border border-white/10 p-2 text-xs uppercase tracking-[0.3em] text-neutral-300 transition hover:border-white/40 disabled:opacity-40"
            aria-label="Next maps"
          >
            →
          </button>
        </div>
      </div>
      <div className="relative overflow-hidden" ref={viewportRef}>
        <motion.div
          ref={trackRef}
          className="flex gap-6"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: constraints.left, right: constraints.right }}
          dragElastic={0.08}
        >
          {maps.map((map, index) => {
            const previewSrc = map.splash || map.listViewIcon || map.displayIcon;
            return (
            <article
              key={map.uuid}
              className="group w-72 shrink-0 rounded-3xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur"
            >
              <div className="relative mb-4 h-40 w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={previewSrc}
                  alt={map.displayName}
                  fill
                  sizes="(max-width: 768px) 80vw, 320px"
                  quality={90}
                  priority={index < 2}
                  unoptimized
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
              <h4 className="text-xl font-semibold">{map.displayName}</h4>
              <p className="mt-2 text-xs uppercase tracking-[0.4em] text-neutral-400">
                {map.coordinates || "Unknown"}
              </p>
              <p className="mt-4 text-sm text-neutral-300">
                {map.mapUrl || "valorant://"}
              </p>
            </article>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
