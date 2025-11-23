import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface GlowCardProps extends HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
}

/**
 * Aceternity inspired hover glow card with animated border.
 */
export function GlowCard({
  children,
  className,
  glowColor = "rgba(239,68,68,0.4)",
  ...props
}: GlowCardProps) {
  return (
    <div className={cn("group relative rounded-2xl p-[1px]", className)} {...props}>
      <div
        aria-hidden
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at top, ${glowColor}, transparent 60%)`,
          filter: "blur(12px)",
        }}
      />
      <div className="relative rounded-2xl bg-gradient-to-b from-neutral-900 to-black border border-white/5 p-6 h-full">
        {children}
      </div>
    </div>
  );
}
