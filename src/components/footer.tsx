"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { dictionary } from "@/lib/dictionary";

export function Footer() {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") === "en" ? "en" : "tr";
  const t = dictionary[lang];

  return (
    <footer className="bg-black border-t border-white/10 py-10 text-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold mb-2">{t.heroTitle}</h3>
          <p className="text-neutral-400 text-sm">
            {t.footerDesc}
          </p>
        </div>
        <div className="flex gap-6 text-sm text-neutral-400">
          <Link href={`/?lang=${lang}`} className="hover:text-white transition-colors">
            {t.home}
          </Link>
          <Link href={`/agents?lang=${lang}`} className="hover:text-white transition-colors">
            {t.agents}
          </Link>
          <Link href={`/maps?lang=${lang}`} className="hover:text-white transition-colors">
            {t.maps}
          </Link>
          <Link href={`/weapons?lang=${lang}`} className="hover:text-white transition-colors">
            {t.weapons}
          </Link>
        </div>
        <div className="text-neutral-500 text-xs">
          &copy; {new Date().getFullYear()} {t.heroTitle}.
        </div>
      </div>
    </footer>
  );
}
