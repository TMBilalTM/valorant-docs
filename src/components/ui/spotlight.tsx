import { cn } from "@/lib/utils";

interface SpotlightProps {
  className?: string;
  size?: number;
  intensity?: number;
  color?: string;
}

/**
 * Magic UI inspired spotlight that paints a blurred radial gradient behind content.
 */
export function Spotlight({
  className,
  size = 320,
  intensity = 0.35,
  color = "88, 28, 135",
}: SpotlightProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute select-none blur-3xl",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, rgba(${color}, ${intensity}) 0%, transparent 70%)`,
      }}
    />
  );
}
