
import { getCeremonies } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";

export default async function CeremoniesPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const ceremonies = await getCeremonies(apiLang);

  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-10">{t.ceremonies}</h1>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {ceremonies.map((ceremony) => (
          <div
            key={ceremony.uuid}
            className="bg-neutral-900 border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center hover:bg-neutral-800 transition-colors"
          >
            <h2 className="text-2xl font-bold text-valorant-red text-center">{ceremony.displayName}</h2>
            <p className="text-neutral-500 text-xs mt-2 break-all text-center">{ceremony.assetPath}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
