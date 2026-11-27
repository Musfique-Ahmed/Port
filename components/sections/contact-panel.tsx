"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Github, Linkedin, MapPin, Download, FileText, Phone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const SOCIALS = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: site.phone,
    href: `tel:${site.phone?.replace(/\s+/g, "")}`,
    Icon: Phone,
    external: false,
  },
  {
    label: "GitHub",
    value: "@Musfique-Ahmed",
    href: site.socials.github,
    Icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "/in/musfique-ahmed-ds",
    href: site.socials.linkedin,
    Icon: Linkedin,
    external: true,
  },
  {
    label: "Portfolio",
    value: "musfique-ahmed.github.io",
    href: site.socials.portfolio,
    Icon: Globe,
    external: true,
  },
  {
    label: "Location",
    value: site.location,
    href: null,
    Icon: MapPin,
    external: false,
  },
];

export function ContactPanel() {
  return (
    <section id="contact" className="relative border-t border-hairline pt-16 pb-20 md:pt-20 md:pb-24">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="text-[13px] text-muted-3">Get in touch</span>
            <h2 className="mt-3 text-display-2 text-foreground">
              Hiring for AI/ML engineering, or want to collaborate on a paper
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted-1 md:text-[17px]">
              If you have a project that needs a real ML system behind it, or a
              dataset that needs a careful evaluation protocol, send a note. I read
              every message.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="accent">
                <a href={`mailto:${site.email}`}>
                  <Mail className="h-4 w-4" />
                  {site.email}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={site.resumeUrl} target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" /> Résumé
                </a>
              </Button>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-3">
              {[
                { term: "Reply time", desc: "Within a day or two" },
                { term: "Time zone", desc: "GMT+6, Dhaka" },
                { term: "Remote", desc: "Bangladesh or UTC+2" },
              ].map((r) => (
                <div key={r.term} className="bg-surface px-5 py-4">
                  <dt className="text-[12px] text-muted-3">{r.term}</dt>
                  <dd className="mt-1.5 text-[14px] text-foreground">{r.desc}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <ul className="divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface">
              {SOCIALS.map((s) => {
                const inner = (
                  <>
                    <span className="flex items-center gap-3.5">
                      <s.Icon
                        className="h-4 w-4 shrink-0 text-muted-3"
                        strokeWidth={1.5}
                      />
                      <span>
                        <span className="block text-[12px] text-muted-3">{s.label}</span>
                        <span className="mt-0.5 block text-[14px] text-foreground">
                          {s.value}
                        </span>
                      </span>
                    </span>
                    {s.href && (
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                        strokeWidth={1.5}
                      />
                    )}
                  </>
                );

                return (
                  <li key={s.label}>
                    {s.href ? (
                      <a
                        href={s.href}
                        target={s.external ? "_blank" : undefined}
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center justify-between gap-4 px-5 py-4">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
              <li>
                <a
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2"
                >
                  <span className="flex items-center gap-3.5">
                    <FileText className="h-4 w-4 shrink-0 text-muted-3" strokeWidth={1.5} />
                    <span>
                      <span className="block text-[12px] text-muted-3">Résumé</span>
                      <span className="mt-0.5 block text-[14px] text-foreground">
                        PDF, one-page summary
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    strokeWidth={1.5}
                  />
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <footer className="mt-16 flex flex-col items-start justify-between gap-2 border-t border-hairline pt-6 text-[12px] text-muted-3 md:flex-row md:items-center">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span className="font-mono">v2026.07 · updated this week</span>
        </footer>
      </div>
    </section>
  );
}
