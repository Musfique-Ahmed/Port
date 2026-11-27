"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProjectThumb } from "@/components/project-thumb";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectBento() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section className="relative pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="container">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[13px] text-muted-3">Projects</span>
            <h2 className="mt-3 text-display-2 text-foreground">
              Systems built and shipped
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 self-start text-[14px] text-muted-1 transition-colors hover:text-foreground"
          >
            All projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Featured */}
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} project={p} tall={i === 0} />
          ))}
        </div>

        {/* Rest */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({
  project,
  tall,
}: {
  project: (typeof projects)[number];
  tall?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-hairline bg-surface transition-colors duration-150 hover:bg-surface-2"
      )}
    >
      <Link href={`/projects/${project.slug}`} className="block">
        <ProjectThumb project={project} large className="rounded-none border-0" />
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] text-muted-3">
              {project.category} · {project.year}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </div>
          <h3
            className={cn(
              "mt-3 font-medium tracking-[-0.015em] text-foreground",
              tall ? "text-[22px] md:text-[26px]" : "text-[19px] md:text-[21px]"
            )}
          >
            {project.title}
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-1 md:text-[15px]">
            {project.shortDescription}
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
            {project.tech.length > 5 && (
              <span className="inline-flex items-center px-1 text-[11px] text-muted-3">
                +{project.tech.length - 5} more
              </span>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-hairline pt-4 text-[12px]">
            {project.outcomes.slice(0, 3).map((o) => (
              <span key={o.label}>
                <span className="font-mono tabular-nums text-foreground">{o.value}</span>{" "}
                <span className="text-muted-3">{o.label}</span>
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ProjectCard({
  project,
  compact,
}: {
  project: (typeof projects)[number];
  compact?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full overflow-hidden rounded-xl border border-hairline bg-surface transition-colors duration-150 hover:bg-surface-2"
    >
      <Link href={`/projects/${project.slug}`} className="flex h-full flex-col">
        <ProjectThumb project={project} className="rounded-none border-0" />
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-muted-3">
              {project.category}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </div>
          <h3 className="mt-2 text-[16px] font-medium tracking-[-0.015em] text-foreground">
            {project.title}
          </h3>
          {compact && (
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted-1">
              {project.shortDescription}
            </p>
          )}
          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <div className="flex min-w-0 items-center gap-1 overflow-hidden">
              {project.tech.slice(0, 2).map((t) => (
                <Badge key={t} size="sm" className="shrink-0">
                  {t}
                </Badge>
              ))}
              {project.tech.length > 2 && (
                <span className="shrink-0 font-mono text-[11px] text-muted-3">
                  +{project.tech.length - 2}
                </span>
              )}
            </div>
            <span className="shrink-0 font-mono text-[11px] text-muted-3">
              {project.year}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}