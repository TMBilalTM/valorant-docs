interface PlayerCardStatsProps {
  stats: {
    label: string;
    value: string;
    hint?: string;
  }[];
}

export function PlayerCardStats({ stats }: PlayerCardStatsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-[32px] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-neutral-400">{stat.label}</p>
          <p className="mt-4 text-4xl font-black">{stat.value}</p>
          {stat.hint && <p className="mt-2 text-sm text-neutral-400">{stat.hint}</p>}
        </div>
      ))}
    </section>
  );
}
