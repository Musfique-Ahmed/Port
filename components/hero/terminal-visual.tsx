"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// A static instrument readout of the work itself — the real figures from
// the projects, papers and open-source work. No typing animation, no loop:
// this is a readout, not a demo of a shell.

type Row = {
  label: string;
  value: string;
  note?: string;
  /** The one row the accent marks. Everything else stays neutral. */
  lead?: boolean;
};

const ROWS: Row[] = [
  {
    label: "Traffic violation detection",
    value: "0.74 mAP@0.5",
    note: "YOLOv9 · real-time · Dhaka roads",
  },
  {
    label: "BanglishHate benchmark",
    value: "0.84 macro-F1",
    note: "12,403 code-mixed samples · IEEE 2025",
    lead: true,
  },
  {
    label: "Open-source contributions",
    value: "live",
    note: "pulled from github.com/Musfique-Ahmed",
  },
];

export function TerminalVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-hairline bg-surface",
        className
      )}
    >
      {/* window chrome */}
      <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
        <span className="font-mono text-[11px] text-muted-3">~/musfique — readout</span>
        <span className="font-mono text-[11px] text-muted-3">v2026.07</span>
      </div>

      <div className="p-5">
        <div className="font-mono text-[11px] text-muted-3">
          measured results
        </div>

        <dl className="mt-4 divide-y divide-hairline">
          {ROWS.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-4 py-3">
              <div className="min-w-0">
                <dt className="truncate text-[13px] text-muted-1">{r.label}</dt>
                {r.note && (
                  <dd className="mt-1 font-mono text-[11px] leading-relaxed text-muted-3">
                    {r.note}
                  </dd>
                )}
              </div>
              <dd
                className={cn(
                  "shrink-0 font-mono text-[15px] tabular-nums",
                  r.lead ? "text-accent" : "text-foreground"
                )}
              >
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
