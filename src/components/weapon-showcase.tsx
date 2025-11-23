"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Weapon } from "@/types";

const labels = {
  en: {
    rotation: "Rotation",
    fireRate: "Fire Rate",
    magazine: "Magazine",
    damage: "Damage",
    cost: "Cost",
    next: "Next",
    prev: "Prev",
    inspect: "Inspect Loadout",
    free: "FREE",
  },
  tr: {
    rotation: "Rotasyon",
    fireRate: "Atış Hızı",
    magazine: "Şarjör",
    damage: "Hasar",
    cost: "Maliyet",
    next: "İleri",
    prev: "Geri",
    inspect: "Yükü İncele",
    free: "ÜCRETSİZ",
  },
};

type LangKey = keyof typeof labels;

interface FeaturedWeaponCarouselProps {
  weapons: Weapon[];
  lang: LangKey;
}

export function FeaturedWeaponCarousel({ weapons, lang }: FeaturedWeaponCarouselProps) {
  const [index, setIndex] = useState(0);
  const ui = labels[lang];
  const current = weapons[index] ?? weapons[0];

  const stats = useMemo(() => {
    const weaponStats = current?.weaponStats;
    if (!weaponStats) return null;
    const damageRange = weaponStats.damageRanges?.[0];
    return {
      fireRate: weaponStats.fireRate?.toFixed(1),
      magazine: weaponStats.magazineSize,
      damage:
        damageRange &&
        `${Math.round(damageRange.headDamage)} / ${Math.round(damageRange.bodyDamage)} / ${Math.round(
          damageRange.legDamage ?? 0
        )}`,
    };
  }, [current]);

  const cycle = (direction: 1 | -1) => {
    setIndex((prev) => {
      if (weapons.length === 0) return 0;
      return (prev + direction + weapons.length) % weapons.length;
    });
  };

  if (!current) return null;

  return (
    <div className="rounded-[48px] border border-white/10 bg-gradient-to-r from-black via-slate-950 to-black p-10 text-white shadow-[0_25px_120px_rgba(8,8,8,0.6)]">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-neutral-400">{ui.rotation}</p>
          <h2 className="mt-2 text-4xl font-black md:text-5xl">{current.displayName}</h2>
          <p className="mt-2 text-sm text-neutral-300">
            {current.shopData?.categoryText || current.category?.split("::").pop()}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => cycle(-1)}
            className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-neutral-200 transition hover:border-white"
          >
            {ui.prev}
          </button>
          <button
            type="button"
            onClick={() => cycle(1)}
            className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-neutral-200 transition hover:border-white"
          >
            {ui.next}
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-4 text-sm">
            {stats && (
              <>
                <SpecChip label={ui.fireRate} value={`${stats.fireRate} rps`} />
                <SpecChip label={ui.magazine} value={`${stats.magazine} rnds`} />
                <SpecChip label={ui.damage} value={stats.damage} />
              </>
            )}
            <SpecChip
              label={ui.cost}
              value={current.shopData?.cost ? `${current.shopData.cost} VP` : ui.free}
            />
          </div>
          <p className="text-neutral-300">
            {current.weaponStats?.feature || current.shopData?.categoryText || "Signature armament from the Protocol."}
          </p>
          <Link
            href={`/weapons/${current.uuid}?lang=${lang}`}
            className="inline-flex items-center rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.4em] text-white transition hover:border-white"
          >
            {ui.inspect}
          </Link>
        </div>

        <div className="relative min-h-[18rem] overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900 via-black to-black">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.uuid}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={current.displayIcon}
                alt={current.displayName}
                fill
                priority
                className="object-contain drop-shadow-[0_35px_80px_rgba(0,0,0,0.8)]"
              />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}

interface SpecChipProps {
  label: string;
  value?: string | number | null;
}

function SpecChip({ label, value }: SpecChipProps) {
  if (!value) return null;
  return (
    <span className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-neutral-200">
      {label}: <span className="font-semibold text-white">{value}</span>
    </span>
  );
}

interface WeaponRackProps {
  weapons: Weapon[];
  lang: LangKey;
}

export function WeaponRack({ weapons, lang }: WeaponRackProps) {
  const ui = labels[lang];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {weapons.map((weapon, index) => (
        <motion.article
          key={weapon.uuid}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: index * 0.03 }}
          className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 text-white"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-neutral-400">
                {weapon.shopData?.categoryText || weapon.category}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{weapon.displayName}</h3>
            </div>
            <span className="text-sm text-neutral-400">#{String(index + 1).padStart(2, "0")}</span>
          </div>

          <div className="relative mt-6 h-32 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-black/60 via-transparent to-black/30">
            <Image
              src={weapon.displayIcon}
              alt={weapon.displayName}
              fill
              unoptimized
              className="object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.7)] transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center text-xs uppercase tracking-[0.3em] text-neutral-400">
            <div>
              <p>{ui.fireRate}</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {weapon.weaponStats?.fireRate?.toFixed(1) ?? "--"}
              </p>
            </div>
            <div>
              <p>{ui.magazine}</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {weapon.weaponStats?.magazineSize ?? "--"}
              </p>
            </div>
            <div>
              <p>{ui.cost}</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {weapon.shopData?.cost ? `${weapon.shopData.cost} VP` : ui.free}
              </p>
            </div>
          </div>

          <Link
            href={`/weapons/${weapon.uuid}?lang=${lang}`}
            className="mt-6 inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-2 text-[10px] uppercase tracking-[0.5em] text-white transition hover:border-white/50"
          >
            {ui.inspect}
          </Link>
        </motion.article>
      ))}
    </div>
  );
}
