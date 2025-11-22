import { getWeapons } from "@/lib/api";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import Image from "next/image";
import { dictionary } from "@/lib/dictionary";
import Link from "next/link";

export default async function WeaponsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const weapons = await getWeapons(apiLang);

  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-10">{t.weapons}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {weapons.map((weapon) => (
          <div key={weapon.uuid} className="w-full h-full">
            <CardContainer className="inter-var h-full w-full" containerClassName="py-2 h-full w-full">
              <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-[28rem] rounded-xl p-6 border flex flex-col justify-between">
                <div>
                <CardItem
                  translateZ="50"
                className="text-xl font-bold text-neutral-600 dark:text-white"
              >
                {weapon.displayName}
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
              >
                {weapon.shopData?.categoryText || weapon.category}
              </CardItem>
              <CardItem translateZ="100" className="w-full mt-4">
                <div className="relative w-full h-40">
                    <Image
                    src={weapon.displayIcon}
                    height="1000"
                    width="1000"
                    className="h-full w-full object-contain group-hover/card:shadow-xl"
                    alt={weapon.displayName}
                    />
                </div>
              </CardItem>
              </div>
              <div className="flex justify-between items-center mt-10">
                <CardItem
                  translateZ={20}
                  as="div"
                  className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
                >
                  {t.cost}: {weapon.shopData?.cost || t.free}
                </CardItem>
                <CardItem
                  translateZ={20}
                  as={Link}
                  href={`/weapons/${weapon.uuid}?lang=${langParam}`}
                  className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
                >
                  {t.viewDetails}
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
          </div>
        ))}
      </div>
    </div>
  );
}
