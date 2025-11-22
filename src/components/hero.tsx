"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { dictionary } from "@/lib/dictionary";

export function Hero() {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") === "en" ? "en" : "tr";
  const t = dictionary[lang];

  return (
    <div className="h-[40rem] w-full rounded-md bg-neutral-950 relative flex flex-col items-center justify-center antialiased">
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="relative z-10 text-lg md:text-7xl  bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600  text-center font-sans font-bold">
          {t.heroTitle}
        </h1>
        <p></p>
        <p className="text-neutral-500 max-w-lg mx-auto my-2 text-sm text-center relative z-10">
          {t.heroDesc}
        </p>
      </div>
      <BackgroundBeams />
    </div>
  );
}

export const BackgroundBeams = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "absolute h-full w-full inset-0 bg-neutral-950",
        className
      )}
    >
       <div className="absolute inset-0 bg-[url('https://media.valorant-api.com/maps/2fb9a4fd-47b8-4e7d-a969-74b4046ebd53/splash.png')] bg-cover bg-center opacity-20 blur-sm" />
       <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />
    </div>
  );
};
