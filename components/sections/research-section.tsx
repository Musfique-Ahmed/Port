import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp, Stagger, Item } from "@/components/motion/reveal";
import { SectionHeader } from "./section-header";
import { Badge } from "@/components/ui/badge";

export type Paper = {
  title: string;
  venue: string;
  authors: string[];
  year: string;
  abstract: string;
  citation: string;
  doi?: string;
  link?: string;
  tags: string[];
};

export const papers: Paper[] = [
  {
    title: "BanglishHate: A Reproducible Benchmark for Hate Speech Detection in Code-Mixed Bangla-English",
    venue: "IEEE Conference",
    authors: ["M. Ahmed", "et al."],
    year: "2025",
    abstract:
      "We introduce BanglishHate, a labeled corpus and evaluation protocol for hate speech detection in code-mixed Bangla-English text. The benchmark ships with author-disjoint splits, calibrated baselines spanning classical and transformer families, and an error analysis targeted at ambiguous transliterated samples. We report macro-F1 across five baselines and discuss failure modes common to off-the-shelf multilingual models on this domain.",
    citation:
      "M. Ahmed, et al. 'BanglishHate: A Reproducible Benchmark for Hate Speech Detection in Code-Mixed Bangla-English.' IEEE Conf., 2025.",
    doi: "11022100",
    link: "https://ieeexplore.ieee.org/document/11022100",
    tags: ["NLP", "Benchmark", "Code-mixed", "Reproducibility"],
  },
];

export const researchInterests = [
  "Computer Vision",
  "NLP",
  "LLMs",
  "Data Engineering",
  "Responsible AI",
];

export function ResearchSection() {
  return (
    <section className="relative border-t border-hairline pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="container">
        <SectionHeader
          eyebrow="Research"
          title="Peer-reviewed, with a reproducible protocol"
          description="One paper so far. Each one ships with code, data, and an evaluation protocol anyone can rerun."
        />

        <Stagger className="mt-12 space-y-5">
          {papers.map((p) => (
            <Item key={p.title}>
              <FadeUp y={12}>
                <article className="rounded-xl border border-hairline bg-surface p-7 md:p-9">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{p.venue}</Badge>
                    <span className="font-mono text-[12px] text-muted-3">{p.year}</span>
                    {p.tags.map((t) => (
                      <Badge key={t} size="sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="mt-5 max-w-3xl text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-foreground md:text-[26px]">
                    {p.title}
                  </h3>
                  <div className="mt-2.5 text-[14px] text-muted-2">{p.authors.join(", ")}</div>
                  <div className="mt-7 grid gap-8 md:grid-cols-3">
                    <p className="md:col-span-2 text-[15px] leading-relaxed text-muted-1">
                      {p.abstract}
                    </p>
                    <div className="rounded-lg border border-hairline bg-surface-2 p-5 font-mono text-[12px] leading-relaxed">
                      <div className="text-muted-3">Cite</div>
                      <div className="mt-2 text-muted-1">{p.citation}</div>
                      {p.doi && (
                        <div className="mt-4 text-muted-3">
                          DOI · <span className="text-muted-1">{p.doi}</span>
                        </div>
                      )}
                      {p.link && (
                        <Link
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1 text-accent-fg hover:underline"
                        >
                          Publication
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </FadeUp>
            </Item>
          ))}
        </Stagger>

        <div className="mt-14">
          <h3 className="text-[15px] font-medium text-foreground">Research interests</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {researchInterests.map((i) => (
              <li
                key={i}
                className="rounded-md border border-hairline bg-surface px-3 py-1.5 text-[13px] text-muted-1"
              >
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}