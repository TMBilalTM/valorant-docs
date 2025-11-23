import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface MarqueeProps {
  items: ReactNode[];
  className?: string;
  speed?: number;
}

/**
 * Simple CSS marquee inspired by Aceternity UI text loop.
 */
export function Marquee({ items, className, speed = 25 }: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div
        className="flex w-fit items-center gap-8 animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {items.concat(items).map((item, index) => (
          <div key={index} className="text-sm uppercase tracking-[0.3em] text-neutral-400">
            {item}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee linear infinite; }
      `}</style>
    </div>
  );
}
