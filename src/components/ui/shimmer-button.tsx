"use client";

import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerClassName?: string;
}

/**
 * Magic UI style shimmer button with animated highlight sweep.
 */
export function ShimmerButton({
  className,
  shimmerClassName,
  children,
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white",
        "bg-gradient-to-r from-red-500 via-fuchsia-500 to-orange-500",
        "shadow-[0_15px_30px_rgba(249,115,22,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500",
        className
      )}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 overflow-hidden rounded-full",
          shimmerClassName
        )}
      >
        <span
          className="absolute inset-0 translate-x-[-120%] animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
      </span>
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-120%); }
          30% { transform: translateX(120%); }
          100% { transform: translateX(120%); }
        }
      `}</style>
    </button>
  );
}
