
import { getPlayerCards } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import Image from "next/image";

export default async function PlayerCardsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const playerCards = await getPlayerCards(apiLang);

  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-10">{t.playerCards}</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {playerCards.map((card) => (
          <div
            key={card.uuid}
            className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden hover:border-valorant-red transition-colors group"
          >
            <div className="relative w-full aspect-[3/4]">
               <Image 
                 src={card.largeArt || card.displayIcon || card.smallArt} 
                 alt={card.displayName} 
                 fill 
                 className="object-cover group-hover:scale-105 transition-transform duration-300"
               />
            </div>
            <div className="p-4">
                <h2 className="text-sm font-bold text-white truncate" title={card.displayName}>{card.displayName}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
