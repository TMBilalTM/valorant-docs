import { cn } from "@/lib/utils";

interface RetroGridProps {
  className?: string;
  opacity?: string;
}

/**
 * Background grid inspired by Magic UI Retro Grid component.
 */
export function RetroGrid({ className, opacity = "0.15" }: RetroGridProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10",
        className
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255," +
            opacity +
            ") 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255," +
            opacity +
            ") 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(circle at center, black 40%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 70%)",
        }}
      />
    </div>
  );
}
