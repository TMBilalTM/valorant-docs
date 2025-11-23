import { getWeapon, getContentTiers } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import Link from "next/link";
import { WeaponDetailClient } from "@/components/weapon-detail-client";

export default async function WeaponDetailsPage({
  params,
  searchParams,
}: {
  params: { uuid: string };
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const weapon = await getWeapon(params.uuid, apiLang);
  const contentTiers = await getContentTiers(apiLang);

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href={`/weapons?lang=${langParam}`} className="text-neutral-400 hover:text-white mb-8 inline-block">
          &larr; {t.weapons}
        </Link>
        
        <WeaponDetailClient weapon={weapon} t={t} contentTiers={contentTiers} lang={langParam} />
      </div>
    </div>
  );
}
