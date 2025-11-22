"use client";

import { Weapon, Skin, ContentTier } from "@/types";
import Image from "next/image";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface WeaponDetailClientProps {
  weapon: Weapon;
  t: { [key: string]: string };
  contentTiers: ContentTier[];
}

export function WeaponDetailClient({ weapon, t, contentTiers }: WeaponDetailClientProps) {
  // Default to the weapon's main display icon, but track selected skin
  const [selectedSkin, setSelectedSkin] = useState<Skin | null>(null);
  const [displayImage, setDisplayImage] = useState(weapon.displayIcon);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300; // Adjust scroll amount as needed
      const newScrollLeft =
        direction === "left"
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  const handleSkinClick = (skin: Skin) => {
      setSelectedSkin(skin);
      // Try to find the best image for the skin
      // 1. chromas[0].fullRender (usually the best quality for skins)
      // 2. chromas[0].displayIcon
      // 3. levels[0].displayIcon
      // 4. skin.displayIcon
      const image = skin.chromas?.[0]?.fullRender || 
                    skin.chromas?.[0]?.displayIcon || 
                    skin.levels?.[0]?.displayIcon || 
                    skin.displayIcon;
      
      if (image) {
          setDisplayImage(image);
      }
  };

  const getTierIcon = (tierUuid: string) => {
      const tier = contentTiers.find(t => t.uuid === tierUuid);
      return tier?.displayIcon;
  };

  const getSkinPrice = (skin: Skin | null) => {
      if (!skin) return weapon.shopData?.cost || t.free;
      const tier = contentTiers.find(t => t.uuid === skin.contentTierUuid);
      
      if (!tier) return "N/A";

      // Check if it's a melee weapon to adjust prices
      const isMelee = weapon.category.includes("Melee");

      switch (tier.devName) {
          case "Select": return isMelee ? "1750" : "875";
          case "Deluxe": return isMelee ? "2550" : "1275";
          case "Premium": return isMelee ? "3550" : "1775";
          case "Ultra": return isMelee ? "4950" : "2475";
          case "Exclusive": return "Varies"; 
          default: return "N/A";
      }
  };

  return (
      <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[300px] md:h-[500px] w-full flex items-center justify-center bg-neutral-900/20 rounded-3xl p-8">
             <motion.div
                key={displayImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full"
             >
                <Image
                    src={displayImage}
                    alt={selectedSkin?.displayName || weapon.displayName}
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                />
             </motion.div>
             {selectedSkin && getTierIcon(selectedSkin.contentTierUuid) && (
                 <div className="absolute top-4 right-4 w-12 h-12">
                     <Image 
                        src={getTierIcon(selectedSkin.contentTierUuid)!} 
                        alt="Tier" 
                        fill 
                        className="object-contain"
                     />
                 </div>
             )}
          </div>
          
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{selectedSkin?.displayName || weapon.displayName}</h1>
            <p className="text-xl text-neutral-400 mb-8">{weapon.shopData?.categoryText || weapon.category}</p>
            
            {weapon.weaponStats && (
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-neutral-900 p-4 rounded-lg border border-white/5">
                  <p className="text-neutral-500 text-sm">{t.fireRate}</p>
                  <p className="text-xl font-bold">{weapon.weaponStats?.fireRate ?? "N/A"}</p>
                </div>
                <div className="bg-neutral-900 p-4 rounded-lg border border-white/5">
                  <p className="text-neutral-500 text-sm">{t.magazineSize}</p>
                  <p className="text-xl font-bold">{weapon.weaponStats?.magazineSize ?? "N/A"}</p>
                </div>
                <div className="bg-neutral-900 p-4 rounded-lg border border-white/5">
                  <p className="text-neutral-500 text-sm">{t.reloadTime}</p>
                  <p className="text-xl font-bold">{weapon.weaponStats.reloadTimeSeconds}s</p>
                </div>
                 <div className="bg-neutral-900 p-4 rounded-lg border border-white/5">
                  <p className="text-neutral-500 text-sm">{t.equipTime}</p>
                  <p className="text-xl font-bold">{weapon.weaponStats.equipTimeSeconds}s</p>
                </div>
              </div>
            )}
            
            <div className="mb-8">
               <p className="text-2xl font-bold mb-2 flex items-center gap-2">
                   {t.cost}: 
                   <span className="text-red-500">{getSkinPrice(selectedSkin)}</span>
                   {selectedSkin && getSkinPrice(selectedSkin) !== "Varies" && getSkinPrice(selectedSkin) !== "N/A" && <span className="text-sm text-neutral-500 font-normal">(VP)</span>}
               </p>
            </div>

            {/* Skins Slider */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">Skins</h3>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => scroll("left")}
                            className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={() => scroll("right")}
                            className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 transition-colors"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                
                <div 
                    ref={scrollContainerRef}
                    className="flex gap-3 overflow-x-auto pb-4 snap-x scrollbar-hide scroll-smooth"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {/* Add default weapon as first option */}
                    <button 
                        onClick={() => {
                            setSelectedSkin(null); 
                            setDisplayImage(weapon.displayIcon);
                        }}
                        className={`flex-shrink-0 w-24 h-24 bg-neutral-900 rounded-xl p-2 border-2 transition-all snap-start ${displayImage === weapon.displayIcon ? 'border-red-500 bg-neutral-800' : 'border-transparent hover:border-neutral-700'}`}
                    >
                         <div className="relative w-full h-full">
                            <Image 
                                src={weapon.displayIcon} 
                                alt="Default" 
                                fill 
                                className="object-contain"
                            />
                        </div>
                        <span className="text-[10px] absolute bottom-1 left-0 w-full text-center truncate px-1">Default</span>
                    </button>

                    {weapon.skins.filter(s => s.displayIcon || s.chromas?.[0]?.displayIcon || s.levels?.[0]?.displayIcon).map((skin) => {
                        const icon = skin.displayIcon || skin.chromas?.[0]?.displayIcon || skin.levels?.[0]?.displayIcon;
                        const isSelected = selectedSkin?.uuid === skin.uuid;
                        
                        return (
                            <button 
                                key={skin.uuid}
                                onClick={() => handleSkinClick(skin)}
                                className={`flex-shrink-0 w-24 h-24 bg-neutral-900 rounded-xl p-2 border-2 transition-all snap-start relative ${isSelected ? 'border-red-500 bg-neutral-800' : 'border-transparent hover:border-neutral-700'}`}
                            >
                                <div className="relative w-full h-full mb-2">
                                    <Image 
                                        src={icon} 
                                        alt={skin.displayName} 
                                        fill 
                                        className="object-contain"
                                    />
                                </div>
                                <span className="text-[10px] absolute bottom-1 left-0 w-full text-center truncate px-1 text-neutral-400">{skin.displayName}</span>
                            </button>
                        )
                    })}
                </div>
            </div>
          </div>
        </div>
  );
}
