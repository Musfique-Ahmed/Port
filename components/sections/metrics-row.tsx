import { AnimatedCounter } from "@/components/motion/animated-counter";

type Metric = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  caption?: string;
  decimals?: number;
};

const METRICS: Metric[] = [
  { label: "Published papers", value: 1, suffix: "+", caption: "IEEE conference" },
  { label: "Shipped projects", value: 12, suffix: "+", caption: "production & research" },
  { label: "Scholarships", value: 2, caption: "merit-based awards" },
  { label: "Leadership roles", value: 4, caption: "club, events, mentorship" },
];

export function MetricsRow() {
  return (
    <section className="relative border-y border-hairline">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="bg-surface px-6 py-7 md:px-7 md:py-8">
              <div className="text-[13px] text-muted-2">{m.label}</div>
              <div className="mt-3 text-[32px] font-medium leading-none tracking-[-0.02em] tabular-nums text-foreground md:text-[38px]">
                <AnimatedCounter
                  to={m.value}
                  decimals={m.decimals ?? 0}
                  prefix={m.prefix ?? ""}
                  suffix={m.suffix ?? ""}
                />
              </div>
              <div className="mt-2.5 text-[13px] text-muted-3">{m.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
