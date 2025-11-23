"use client";

import { Weapon, Skin, ContentTier } from "@/types";
import Image from "next/image";
import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const detailLabels = {
  en: {
    heroSubtitle: "Protocol-grade ballistics profile with live skin telemetry.",
    statsHeading: "Ballistics Data",
    damageHeading: "Damage Matrix",
    skinsHeading: "Skin Inventory",
    defaultSkin: "Base Model",
    range: "Range",
    head: "Head",
    body: "Body",
    leg: "Leg",
    meters: "m",
    tier: "Tier",
  },
  tr: {
    heroSubtitle: "Protokol seviyesinde balistik profil ve canlı skin telemetrisi.",
    statsHeading: "Balistik Veriler",
    damageHeading: "Hasar Matrisi",
    skinsHeading: "Skin Envanteri",
    defaultSkin: "Standart Model",
    range: "Menzil",
    head: "Kafa",
    body: "Gövde",
    leg: "Bacak",
    meters: "m",
    tier: "Seviye",
  },
};

type LangKey = keyof typeof detailLabels;

interface WeaponDetailClientProps {
  weapon: Weapon;
  t: { [key: string]: string };
  contentTiers: ContentTier[];
  lang: LangKey;
}

export function WeaponDetailClient({ weapon, t, contentTiers, lang }: WeaponDetailClientProps) {
  const ui = detailLabels[lang] ?? detailLabels.tr;
  const baseImage = weapon.displayIcon;
  const [selectedSkin, setSelectedSkin] = useState<Skin | null>(null);
  const [displayImage, setDisplayImage] = useState(baseImage);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const damageRanges = weapon.weaponStats?.damageRanges ?? [];

  const stats = useMemo(() => {
    if (!weapon.weaponStats) return [];
    return [
      { label: t.fireRate, value: `${weapon.weaponStats.fireRate?.toFixed(1) ?? "--"} rps` },
      { label: t.magazineSize, value: weapon.weaponStats.magazineSize ?? "--" },
      { label: t.reloadTime, value: `${weapon.weaponStats.reloadTimeSeconds ?? "--"}s` },
      { label: t.equipTime, value: `${weapon.weaponStats.equipTimeSeconds ?? "--"}s` },
    ];
  }, [t.equipTime, t.fireRate, t.magazineSize, t.reloadTime, weapon.weaponStats]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const delta = 280;
    const next =
      direction === "left"
        ? scrollContainerRef.current.scrollLeft - delta
        : scrollContainerRef.current.scrollLeft + delta;
    scrollContainerRef.current.scrollTo({ left: next, behavior: "smooth" });
  };

  const resolveSkinImage = (skin: Skin) =>
    skin.chromas?.[0]?.fullRender ||
    skin.chromas?.[0]?.displayIcon ||
    skin.levels?.[0]?.displayIcon ||
    skin.displayIcon;

  const handleSkinClick = (skin: Skin) => {
    setSelectedSkin(skin);
    const src = resolveSkinImage(skin);
    if (src) setDisplayImage(src);
  };

  const getTierIcon = (tierUuid?: string | null) => {
    if (!tierUuid) return undefined;
    const tier = contentTiers.find((entry) => entry.uuid === tierUuid);
    return tier?.displayIcon;
  };

  const getSkinPrice = (skin: Skin | null) => {
    if (!skin) return weapon.shopData?.cost || t.free;
    const tier = contentTiers.find((entry) => entry.uuid === skin.contentTierUuid);
    if (!tier) return "N/A";
    const isMelee = weapon.category.includes("Melee");
    switch (tier.devName) {
      case "Select":
        return isMelee ? "1750" : "875";
      case "Deluxe":
        return isMelee ? "2550" : "1275";
      case "Premium":
        return isMelee ? "3550" : "1775";
      case "Ultra":
        return isMelee ? "4950" : "2475";
      case "Exclusive":
        return "Varies";
      default:
        return "N/A";
    }
  };

  const skins = weapon.skins.filter((skin) => resolveSkinImage(skin));

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-black via-slate-950 to-black p-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-neutral-400">
              {weapon.shopData?.categoryText || weapon.category}
            </p>
            <h1 className="mt-4 text-4xl font-black md:text-6xl">
              {selectedSkin?.displayName || weapon.displayName}
            </h1>
            <p className="mt-4 text-neutral-300">{ui.heroSubtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.4em] text-neutral-400">
              <span className="rounded-full border border-white/10 px-4 py-2">
                {t.cost}: <span className="text-white">{getSkinPrice(selectedSkin)}</span>
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2">
                {ui.tier}: {selectedSkin?.contentTierUuid ? "Skin" : "Base"}
              </span>
            </div>
            <p className="mt-6 text-sm text-neutral-400">
              {weapon.weaponStats?.feature || weapon.shopData?.categoryText || "Signature weapon from the Protocol."}
            </p>
          </div>

          <div className="relative h-[320px] w-full overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-tr from-black/40 via-transparent to-transparent p-6 sm:h-[420px]">
            <motion.div
              key={displayImage}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute inset-6"
            >
              <Image
                src={displayImage}
                alt={selectedSkin?.displayName || weapon.displayName}
                fill
                unoptimized
                className="object-contain drop-shadow-[0_35px_80px_rgba(0,0,0,0.8)]"
                priority
              />
            </motion.div>
            {selectedSkin && getTierIcon(selectedSkin.contentTierUuid) && (
              <div className="absolute top-6 right-6 h-12 w-12">
                <Image
                  src={getTierIcon(selectedSkin.contentTierUuid)!}
                  alt="Tier"
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {stats.length > 0 && (
        <section>
          <h2 className="text-sm uppercase tracking-[0.5em] text-neutral-400">{ui.statsHeading}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {stats.map((spec) => (
              <div key={spec.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-neutral-400">{spec.label}</p>
                <p className="mt-3 text-2xl font-semibold text-white">{spec.value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {damageRanges.length > 0 && (
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-sm uppercase tracking-[0.5em] text-neutral-400">{ui.damageHeading}</h2>
              <p className="text-neutral-400">{weapon.displayName}</p>
            </div>
          </div>
          <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <div className="grid grid-cols-4 bg-white/5 text-xs uppercase tracking-[0.3em] text-neutral-400">
              <div className="px-4 py-3">{ui.range}</div>
              <div className="px-4 py-3">{ui.head}</div>
              <div className="px-4 py-3">{ui.body}</div>
              <div className="px-4 py-3">{ui.leg}</div>
            </div>
            {damageRanges.map((range) => (
              <div
                key={`${range.rangeStartMeters}-${range.rangeEndMeters}`}
                className="grid grid-cols-4 border-t border-white/5 text-lg text-white"
              >
                <div className="px-4 py-4 text-sm text-neutral-300">
                  {range.rangeStartMeters}-{range.rangeEndMeters} {ui.meters}
                </div>
                <div className="px-4 py-4">{Math.round(range.headDamage)}</div>
                <div className="px-4 py-4">{Math.round(range.bodyDamage)}</div>
                <div className="px-4 py-4">{Math.round(range.legDamage)}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm uppercase tracking-[0.5em] text-neutral-400">{ui.skinsHeading}</h2>
            <p className="text-neutral-400">{skins.length + 1} loadouts</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="rounded-full border border-white/10 p-2 text-xs uppercase tracking-[0.3em] text-neutral-200 transition hover:border-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="rounded-full border border-white/10 p-2 text-xs uppercase tracking-[0.3em] text-neutral-200 transition hover:border-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={scrollContainerRef} className="no-scrollbar flex gap-4 overflow-x-auto pb-4">
          <button
            type="button"
            onClick={() => {
              setSelectedSkin(null);
              setDisplayImage(baseImage);
            }}
            className={`group relative h-32 w-28 flex-shrink-0 rounded-3xl border px-3 py-4 transition ${
              !selectedSkin ? "border-white/40 bg-white/10" : "border-white/10 bg-white/5 hover:border-white/30"
            }`}
          >
            <div className="relative h-full w-full">
              <Image src={baseImage} alt="Default" fill className="object-contain" />
            </div>
            <span className="absolute bottom-2 left-1/2 w-[90%] -translate-x-1/2 text-center text-[10px] uppercase tracking-[0.3em] text-white">
              {ui.defaultSkin}
            </span>
          </button>

          {skins.map((skin) => {
            const icon = resolveSkinImage(skin)!;
            const isSelected = selectedSkin?.uuid === skin.uuid;
            return (
              <button
                type="button"
                key={skin.uuid}
                onClick={() => handleSkinClick(skin)}
                className={`group relative h-32 w-28 flex-shrink-0 rounded-3xl border px-3 py-4 transition ${
                  isSelected ? "border-white/40 bg-white/10" : "border-white/10 bg-white/5 hover:border-white/30"
                }`}
              >
                <div className="relative h-full w-full">
                  <Image src={icon} alt={skin.displayName} fill className="object-contain" />
                </div>
                <span className="absolute bottom-2 left-1/2 w-[90%] -translate-x-1/2 truncate text-center text-[10px] uppercase tracking-[0.3em] text-white">
                  {skin.displayName}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
