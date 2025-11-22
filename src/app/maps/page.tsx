import { getMaps } from "@/lib/api";
import Image from "next/image";
import { dictionary } from "@/lib/dictionary";

export default async function MapsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const maps = await getMaps(apiLang);

  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-10">{t.maps}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {maps.map((map) => (
          <div key={map.uuid} className="relative group overflow-hidden rounded-xl aspect-video border border-white/10">
            <Image
              src={map.splash}
              alt={map.displayName}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <h2 className="text-2xl font-bold text-white">{map.displayName}</h2>
            </div>
            <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded text-white text-sm font-semibold">
                {map.coordinates}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
