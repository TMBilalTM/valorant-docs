import { Hero } from "@/components/hero";
import { Suspense } from "react";

export default function Page() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <Suspense>
        <Hero />
      </Suspense>
    </main>
  );
}
