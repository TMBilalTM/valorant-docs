import { getAgents } from "@/lib/api";
import { dictionary } from "@/lib/dictionary";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";
import { AgentShowcase } from "@/components/agent-showcase";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import Image from "next/image";

export default async function AgentsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const t = dictionary[langParam];
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const agents = await getAgents(apiLang);
  const playableAgents = agents.filter((agent) => agent.isPlayableCharacter);
  const featuredAgents = playableAgents.slice(0, 6);
  const remainingAgents = playableAgents.slice(6);

  const heroCopy = {
    en: "Assemble the perfect roster with at-a-glance roles, portraits, and kit descriptions.",
    tr: "Rolleri, portreleri ve yetenek açıklamalarını tek bakışta görerek ideal kadroyu kur.",
  };

  const heroTag = langParam === "en" ? "VALORANT // AGENTS" : "VALORANT // AJANLAR";

  return (
    <div className="relative min-h-screen overflow-hidden bg-black py-24 px-4">
      <RetroGrid opacity="0.04" />
      <Spotlight className="-top-10 left-20" size={460} intensity={0.35} color="255, 70, 85" />
      <Spotlight className="bottom-0 right-10" size={360} intensity={0.25} color="59, 130, 246" />

      <div className="relative z-10 mx-auto mb-12 max-w-4xl text-center text-white">
        <p className="text-sm uppercase tracking-[0.4em] text-neutral-400">{t.showcase}</p>
        <h1 className="mt-4 text-4xl font-black md:text-5xl">{t.agents}</h1>
        <p className="mt-4 text-neutral-300">{heroCopy[langParam]}</p>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <AgentShowcase agents={featuredAgents} heroTag={heroTag} />
      </div>

      {remainingAgents.length > 0 && (
        <div className="relative z-10 mx-auto mt-16 max-w-6xl">
          <div className="mb-6 text-center text-neutral-400">
            <p className="text-xs uppercase tracking-[0.4em]">{t.showcase}</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {langParam === "en" ? "All Operatives" : "Tüm Ajanlar"}
            </p>
          </div>
          <BentoGrid>
            {remainingAgents.map((agent, i) => (
              <BentoGridItem
                key={agent.uuid}
                title={agent.displayName}
                description={agent.description}
                header={
                  <div className="relative flex h-full w-full min-h-[6rem] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/5 via-black to-black">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,70,85,0.35),_transparent_55%)]" />
                    <Image
                      src={agent.displayIcon}
                      alt={agent.displayName}
                      fill
                      className="object-contain opacity-80 transition duration-300 group-hover/bento:scale-105"
                    />
                  </div>
                }
                className={i === 3 || i === 6 ? "md:col-span-2" : ""}
                icon={
                  agent.role && (
                    <span className="inline-flex items-center rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-widest text-neutral-300">
                      {agent.role.displayName}
                    </span>
                  )
                }
              />
            ))}
          </BentoGrid>
        </div>
      )}
    </div>
  );
}
