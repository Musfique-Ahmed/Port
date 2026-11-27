import { AnimatedCounter } from "@/components/motion/animated-counter";
import { FadeUp } from "@/components/motion/reveal";
import { SectionHeader } from "./section-header";
import { Megaphone, Calendar, Users, Handshake, Mic } from "lucide-react";

type Impact = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  caption: string;
};

const IMPACTS: Impact[] = [
  { label: "Students mentored", value: 200, suffix: "+", Icon: Users, caption: "1:1 and cohort guidance" },
  { label: "Events run", value: 24, suffix: "+", Icon: Calendar, caption: "talks, hackathons, demos" },
  { label: "Workshops delivered", value: 15, suffix: "+", Icon: Mic, caption: "ML, CV, career" },
  { label: "Industry partners", value: 8, suffix: "+", Icon: Handshake, caption: "sponsors, mentors, judges" },
  { label: "Active members", value: 350, suffix: "+", Icon: Users, caption: "across cohorts" },
  { label: "Sessions hosted", value: 60, suffix: "+", Icon: Megaphone, caption: "weekly office hours" },
];

export function LeadershipDashboard() {
  return (
    <section className="relative pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="container">
        <SectionHeader
          eyebrow="Leadership"
          title="UIU Data Science Club"
          description="A student-run community focused on shipping. The numbers below are what the club has run so far."
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Founder story card */}
          <FadeUp className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-xl border border-hairline bg-surface p-7 md:p-8">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-[2px] bg-accent" />
                  <span className="text-[13px] text-muted-2">Founder · President</span>
                </div>
                <h3 className="mt-5 text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-foreground md:text-[24px]">
                  The homework is shipping.
                </h3>
                <p className="mt-5 text-[15px] leading-relaxed text-muted-1">
                  UIU DSC exists so students leave with deployed projects, peer-reviewed
                  code, and a network that actually helps. We run weekly critique, partner
                  with industry, and put first-time speakers on real stages.
                </p>
                <ul className="mt-6 space-y-2.5 text-[14px] text-muted-1">
                  {[
                    "Built a public project gallery to replace CVs with proof.",
                    "Wrote evaluation-first rubrics for project reviews.",
                    "Created a mentor pool of alumni now working in industry.",
                  ].map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-[9px] inline-block h-px w-3 shrink-0 bg-accent" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-1.5">
                  {["Community", "Mentorship", "Workshops", "Partnerships", "Critique"].map(
                    (t) => (
                      <span
                        key={t}
                        className="rounded-md border border-hairline bg-surface-2 px-2.5 py-1 text-[12px] text-muted-3"
                      >
                        {t}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Stats */}
          <div className="lg:col-span-8">
            <div className="mb-6">
              <span className="text-[13px] text-muted-3">Impact</span>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 md:grid-cols-3">
              {IMPACTS.map((m, i) => (
                <FadeUp key={m.label} delay={i * 0.04}>
                  <div className="group">
                    <div className="flex items-center gap-2">
                      <m.Icon
                        className="h-4 w-4 shrink-0 text-muted-3 transition-colors group-hover:text-foreground"
                        strokeWidth={1.5}
                      />
                      <span className="text-[13px] text-muted-2">{m.label}</span>
                    </div>
                    <div className="mt-2.5 text-[36px] font-medium leading-none tracking-[-0.02em] tabular-nums text-foreground md:text-[42px]">
                      <AnimatedCounter
                        to={m.value}
                        prefix={m.prefix ?? ""}
                        suffix={m.suffix ?? ""}
                      />
                    </div>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted-3">
                      {m.caption}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
