import { FadeUp, Stagger, Item } from "@/components/motion/reveal";
import { SectionHeader } from "./section-header";
import {
  Code2,
  Database,
  Server,
  Brain,
  Eye,
  Wrench,
} from "lucide-react";

type Skill = { name: string; hint?: string };
type Group = { title: string; Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; items: Skill[] };

const GROUPS: Group[] = [
  {
    title: "Languages",
    Icon: Code2,
    items: [
      { name: "Python", hint: "ML · scripting" },
      { name: "SQL", hint: "analytics · ETL" },
      { name: "TypeScript", hint: "apps · APIs" },
    ],
  },
  {
    title: "Web & Backend",
    Icon: Server,
    items: [
      { name: "Next.js", hint: "App Router · RSC" },
      { name: "FastAPI", hint: "async APIs" },
      { name: "React", hint: "19" },
    ],
  },
  {
    title: "Machine Learning",
    Icon: Brain,
    items: [
      { name: "Machine Learning", hint: "tabular · classical" },
      { name: "Deep Learning", hint: "CNNs · Transformers" },
      { name: "PyTorch", hint: "training · eval" },
      { name: "TensorFlow", hint: "legacy + serving" },
    ],
  },
  {
    title: "Computer Vision & NLP",
    Icon: Eye,
    items: [
      { name: "Computer Vision", hint: "YOLO · detection" },
      { name: "NLP", hint: "Bangla · Banglish" },
      { name: "LLMs", hint: "fine-tune · eval" },
    ],
  },
  {
    title: "Data Engineering",
    Icon: Database,
    items: [
      { name: "Data Engineering", hint: "pipelines · dbt-style" },
      { name: "Power BI", hint: "dashboards" },
      { name: "Excel", hint: "the original IDE" },
    ],
  },
  {
    title: "Tools & Storage",
    Icon: Wrench,
    items: [
      { name: "Git", hint: "branching · review" },
      { name: "Docker", hint: "containers · compose" },
      { name: "MongoDB", hint: "document store" },
      { name: "MySQL", hint: "relational" },
    ],
  },
];

export function SkillGrid() {
  return (
    <section className="relative pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="The stack, grouped by what it does"
          description="What I reach for, and where each piece fits."
        />

        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => (
            <Item key={g.title}>
              <FadeUp y={12}>
                <div className="group h-full rounded-xl border border-hairline bg-surface p-6 transition-colors duration-150 hover:bg-surface-2">
                  <div className="flex items-center gap-2.5">
                    <g.Icon
                      className="h-4 w-4 shrink-0 text-muted-2 transition-colors group-hover:text-foreground"
                      strokeWidth={1.5}
                    />
                    <h3 className="text-[15px] font-medium text-foreground">{g.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-0">
                    {g.items.map((it) => (
                      <li
                        key={it.name}
                        className="flex items-baseline justify-between gap-4 border-b border-hairline py-2.5 last:border-0 last:pb-0"
                      >
                        <span className="text-[14px] text-muted-1">{it.name}</span>
                        {it.hint && (
                          <span className="shrink-0 font-mono text-[11px] text-muted-3">
                            {it.hint}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}