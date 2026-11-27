"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TerminalVisual } from "@/components/hero/terminal-visual";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 48]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-28 md:pt-36 lg:pt-40"
    >
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="container relative">
        {/* Metadata strip — a single row of facts, not a badge */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-hairline pb-5 text-[13px] text-muted-2 md:mb-16"
        >
          <span className="flex items-center gap-2 text-foreground">
            <span className="inline-block h-2 w-2 rounded-[2px] bg-accent" />
            Available for work · Summer 2026
          </span>
          <span>AI / ML engineering</span>
          <span>Research collaborations</span>
          <span className="ml-auto hidden items-center gap-3 md:flex">
            <span>Dhaka, Bangladesh</span>
            <span className="font-mono text-[12px] text-muted-3">v2026.07</span>
          </span>
        </motion.div>

        <motion.div style={{ y, opacity }} className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-foreground">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="block"
              >
                Machine learning
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.06, ease }}
                className="block text-muted-1"
              >
                for Bangladesh.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted-1 md:text-[18px]"
            >
              I build and deploy machine learning systems — real-time computer vision
              on Bangladeshi roads, and evaluation benchmarks for code-mixed
              Bangla-English speech. I also founded the UIU Data Science Club, so the
              next cohort ships work instead of slides.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button asChild size="lg" variant="primary">
                <Link href="/projects">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={site.resumeUrl} target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" /> Résumé
                </a>
              </Button>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-hairline text-muted-1 transition-colors hover:bg-foreground/[0.05] hover:text-foreground"
              >
                <Github className="h-[18px] w-[18px]" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-hairline text-muted-1 transition-colors hover:bg-foreground/[0.05] hover:text-foreground"
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
            </motion.div>
          </div>

          {/* Right: the readout */}
          <div className="lg:col-span-5">
            <TerminalVisual />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
