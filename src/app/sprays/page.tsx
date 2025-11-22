
import { getSprays } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import Image from "next/image";

export default async function SpraysPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const sprays = await getSprays(apiLang);

  // Filter out sprays that don't have any icon to display
  const validSprays = sprays.filter(s => s.fullIcon || s.displayIcon);

  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-10">{t.sprays}</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {validSprays.map((spray) => (
          <div
            key={spray.uuid}
            className="bg-neutral-900 border border-white/10 rounded-xl p-4 flex flex-col items-center hover:border-valorant-red transition-colors group"
          >
            <div className="relative w-full aspect-square mb-4">
               <Image 
                 src={spray.fullIcon || spray.displayIcon} 
                 alt={spray.displayName} 
                 fill 
                 className="object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
               />
            </div>
            <h2 className="text-sm font-bold text-white text-center truncate w-full" title={spray.displayName}>{spray.displayName}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
