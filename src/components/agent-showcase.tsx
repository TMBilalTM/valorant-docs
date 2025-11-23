"use client";

import Image from "next/image";
import { Agent } from "@/types";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

interface AgentShowcaseProps {
  agents: Agent[];
  heroTag: string;
}

export function AgentShowcase({ agents, heroTag }: AgentShowcaseProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {agents.map((agent, index) => {
        const portraitSrc =
          agent.fullPortrait ||
          agent.fullPortraitV2 ||
          agent.bustPortrait ||
          agent.displayIcon ||
          agent.displayIconSmall;

        return (
          <CardContainer key={agent.uuid} containerClassName="py-6" className="w-full">
            <CardBody className="group/card relative h-[26rem] w-full rounded-[32px] border border-white/10 bg-gradient-to-b from-white/5 via-black to-black p-6">
              <CardItem
                translateZ={60}
                className="inline-flex w-fit items-center rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.4em] text-neutral-300"
              >
                {heroTag}
              </CardItem>
              <CardItem translateZ={80} className="mt-6 text-3xl font-black text-white">
                {agent.displayName}
              </CardItem>
              <CardItem translateZ={70} className="mt-2 text-sm text-neutral-400">
                {agent.role?.displayName}
              </CardItem>

              <CardItem translateZ={90} className="absolute inset-x-6 top-24 h-52">
                <div className="relative flex h-full w-full items-center justify-center overflow-visible">
                  {portraitSrc ? (
                    <Image
                      src={portraitSrc}
                      alt={agent.displayName}
                      width={520}
                      height={520}
                      unoptimized
                      priority={index < 3}
                      className="max-h-full max-w-full object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-5xl font-black text-white">
                      {agent.displayName.slice(0, 1)}
                    </div>
                  )}
                </div>
              </CardItem>

              <CardItem
                translateZ={50}
                className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-neutral-300"
              >
                {agent.description}
              </CardItem>
            </CardBody>
          </CardContainer>
        );
      })}
    </div>
  );
}
