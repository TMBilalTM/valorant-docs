
import { getLevelBorders } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import Image from "next/image";

export default async function LevelBordersPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const levelBorders = await getLevelBorders(apiLang);

  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-10">{t.levelBorders}</h1>
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {levelBorders.map((border) => (
          <div
            key={border.uuid}
            className="bg-neutral-900 border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center hover:bg-neutral-800 transition-colors group"
          >
            <div className="relative w-32 h-32 mb-4">
               <Image 
                 src={border.levelNumberAppearance} 
                 alt={border.displayName} 
                 fill 
                 className="object-contain drop-shadow-lg group-hover:scale-110 transition-transform"
               />
            </div>
            <h2 className="text-lg font-bold text-white text-center">{border.displayName}</h2>
            <p className="text-neutral-500 text-sm mt-1">Level {border.startingLevel}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
