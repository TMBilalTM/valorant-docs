"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, Users, Map, Crosshair, Trophy, Square, Image as ImageIcon, ChevronDown, Palette } from "lucide-react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { dictionary } from "@/lib/dictionary";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const lang = searchParams.get("lang") === "en" ? "en" : "tr";
  const t = dictionary[lang];

  const menuItems = [
    { name: t.agents, link: `/agents?lang=${lang}`, icon: Users },
    { name: t.maps, link: `/maps?lang=${lang}`, icon: Map },
    { name: t.weapons, link: `/weapons?lang=${lang}`, icon: Crosshair },
    { name: t.ceremonies, link: `/ceremonies?lang=${lang}`, icon: Trophy },
    { name: t.levelBorders, link: `/levelborders?lang=${lang}`, icon: Square },
    { name: t.playerCards, link: `/playercards?lang=${lang}`, icon: ImageIcon },
    { name: t.sprays, link: `/sprays?lang=${lang}`, icon: Palette },
  ];

  const toggleLanguage = () => {
    const newLang = lang === "tr" ? "en" : "tr";
    const params = new URLSearchParams(searchParams);
    params.set("lang", newLang);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href={`/?lang=${lang}`} className="text-xl font-bold text-white tracking-wider flex items-center gap-2">
           <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold">V</div>
           <span>VALORANT<span className="text-red-500">{t.showcase}</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center h-full">
          <Link
            href={`/?lang=${lang}`}
            className="text-sm font-medium text-neutral-300 hover:text-white transition-colors relative group"
          >
            {t.home}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full" />
          </Link>

          <div 
            className="relative h-full flex items-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-neutral-300 hover:text-white transition-colors group">
              {t.discover}
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isHovered ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 pt-4 w-[800px]"
                >
                  <div className="bg-neutral-900/95 backdrop-blur-xl border border-white/10 rounded-xl p-6 shadow-2xl grid grid-cols-3 gap-4">
                    {menuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.link}
                        className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors group/item"
                      >
                        <div className="p-2 bg-red-500/10 rounded-lg text-red-500 group-hover/item:bg-red-500 group-hover/item:text-white transition-colors">
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-neutral-200 group-hover/item:text-white transition-colors">
                          {item.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-sm font-medium text-neutral-300 hover:text-white transition-colors ml-4"
          >
            <Globe className="w-4 h-4" />
            {lang.toUpperCase()}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
            <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
                <Globe className="w-4 h-4" />
                {lang.toUpperCase()}
            </button>
            <button
            className="text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            >
            {isOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-4">
              <Link
                  href={`/?lang=${lang}`}
                  onClick={() => setIsOpen(false)}
                  className="text-neutral-300 hover:text-white transition-colors py-2 block"
              >
                  {t.home}
              </Link>
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className="text-neutral-300 hover:text-white transition-colors py-2 block flex items-center gap-2"
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
