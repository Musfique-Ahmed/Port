import { FadeUp, Stagger, Item } from "@/components/motion/reveal";
import { SectionHeader } from "./section-header";
import { Code2, Brain, FlaskConical, Cpu, Users, HeartHandshake } from "lucide-react";

const STEPS = [
  {
    year: "Early",
    title: "Programming",
    body: "Started writing code to automate the small things. Python first, then SQL, TypeScript, and the boring glue that holds systems together.",
    Icon: Code2,
  },
  {
    year: "Foundation",
    title: "Data Science",
    body: "Fell into data while trying to understand a real problem. Built pipelines, dashboards, and the habit of asking what the numbers actually mean.",
    Icon: Brain,
  },
  {
    year: "Research",
    title: "First Paper",
    body: "Took an under-served corner of NLP — code-mixed Bangla-English — and built a benchmark serious enough for IEEE review.",
    Icon: FlaskConical,
  },
  {
    year: "AI",
    title: "Production Systems",
    body: "Shifted from notebooks to systems: real-time inference, model serving, evaluation harnesses. AI you can actually deploy.",
    Icon: Cpu,
  },
  {
    year: "Leadership",
    title: "UIU Data Science Club",
    body: "Founded and scaled a student community focused on shipping, not performing. Mentorship, projects, partnerships.",
    Icon: Users,
  },
  {
    year: "Now",
    title: "Community Building",
    body: "Investing time in the people around me: workshops, partnerships, and helping early engineers find their first real audience.",
    Icon: HeartHandshake,
  },
];

export function AboutTimeline() {
  return (
    <section className="relative pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="container">
        <SectionHeader
          eyebrow="About"
          title="How the work arrived"
          description="The order it actually happened in. Each phase pulled the next one into focus."
        />

        <Stagger className="relative mt-12">
          {/* the rule — one flat hairline, no gradient */}
          <div className="absolute left-[15px] top-2 hidden h-[calc(100%-1rem)] w-px bg-hairline md:block" />
          <ol className="space-y-8 md:space-y-8">
            {STEPS.map((s, i) => (
              <Item key={s.title}>
                <FadeUp y={12}>
                  <div className="group relative grid grid-cols-[32px_1fr] items-start gap-5 md:grid-cols-[32px_120px_1fr] md:gap-6">
                    <div className="relative z-10 mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-surface text-muted-2 transition-colors group-hover:text-foreground">
                      <s.Icon className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div className="hidden pt-1 text-[13px] text-muted-3 md:block">
                      <span className="font-mono tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mx-1.5">·</span>
                      {s.year}
                    </div>
                    <div>
                      <div className="text-[13px] text-muted-3 md:hidden">{s.year}</div>
                      <h3 className="mt-1 text-[17px] font-medium tracking-[-0.01em] text-foreground md:text-[19px]">
                        {s.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-1">
                        {s.body}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              </Item>
            ))}
          </ol>
        </Stagger>
      </div>
    </section>
  );
}
