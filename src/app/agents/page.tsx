import { getAgents } from "@/lib/api";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import Image from "next/image";
import { dictionary } from "@/lib/dictionary";

export default async function AgentsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const agents = await getAgents(apiLang);

  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-10">{t.agents}</h1>
      <BentoGrid className="max-w-6xl mx-auto">
        {agents.map((agent, i) => (
          <BentoGridItem
            key={agent.uuid}
            title={agent.displayName}
            description={agent.description}
            header={
              <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 relative overflow-hidden">
                 <Image 
                    src={agent.displayIcon} 
                    alt={agent.displayName}
                    fill
                    className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                 />
              </div>
            }
            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
          />
        ))}
      </BentoGrid>
    </div>
  );
}
