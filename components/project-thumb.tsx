"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

// Renders an inline SVG thumbnail per project category. No external assets needed.
//
// Colour rule for every thumbnail: one accent (the phosphor green) marks the
// single thing that matters in that project — the detection being caught, the
// leading baseline, the active period. Everything else is a neutral step.

const ACCENT = "#34d399";
const INK = "#eef0f3";
const MID = "#a7adb8";
const LOW = "#5a6069";
const PANEL = "#16181d";
const DEEP = "#0c0e11";
const RULE = "rgba(238,240,243,0.08)";

type Props = { project: Project; className?: string; large?: boolean };

function Traffic() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full">
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#101216" />
          <stop offset="1" stopColor="#0c0e11" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g1)" />
      {/* the road, receding */}
      <rect x="0" y="330" width="800" height="170" fill={DEEP} />
      <g stroke={RULE} strokeWidth="1">
        <line x1="0" y1="418" x2="800" y2="418" strokeDasharray="22 26" />
      </g>
      {/* vehicles — one flagged, one not */}
      <g>
        <rect x="120" y="280" width="80" height="50" rx="6" fill={PANEL} stroke={ACCENT} />
        <rect x="135" y="290" width="50" height="20" rx="3" fill={DEEP} stroke={ACCENT} strokeOpacity="0.5" />
        <circle cx="140" cy="335" r="5" fill={DEEP} stroke={ACCENT} strokeOpacity="0.5" />
        <circle cx="180" cy="335" r="5" fill={DEEP} stroke={ACCENT} strokeOpacity="0.5" />
      </g>
      <g>
        <rect x="262" y="242" width="70" height="55" rx="6" fill={PANEL} stroke={RULE} />
        <rect x="274" y="252" width="46" height="18" rx="3" fill={DEEP} stroke={RULE} />
      </g>
      {/* the one detection */}
      <g stroke={ACCENT} strokeWidth="1.5" fill="none">
        <rect x="115" y="272" width="90" height="70" />
        <text x="115" y="264" fontFamily="monospace" fontSize="12" fill={ACCENT}>
          helmet · 0.91
        </text>
      </g>
      <g fontFamily="monospace" fontSize="12" fill={LOW}>
        <text x="24" y="36">yolo-v9 · traffic · frame 0421</text>
        <text x="24" y="58">fps · 24.8 · cuda:0</text>
      </g>
    </svg>
  );
}

function Banglish() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full">
      <defs>
        <linearGradient id="g2" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#101216" />
          <stop offset="1" stopColor="#0c0e11" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g2)" />
      <g fontFamily="monospace" fontSize="13">
        <text x="40" y="72" fill={LOW}>$ bench banglish-hate-v1</text>
        <text x="40" y="102" fill={INK} fontSize="15">macro_f1 · 0.84</text>
        <text x="40" y="128" fill={LOW}>
          samples · 12,403 · splits · 8/1/1
        </text>
      </g>
      {/* leaderboard — one leader in accent, the rest in neutral steps */}
      <g transform="translate(40,190)" fontFamily="monospace" fontSize="12">
        <text x="0" y="-12" fill={LOW}>model · macro_f1</text>
        {[
          { name: "xlm-r-base", v: 0.84, w: 380, lead: true },
          { name: "mbert", v: 0.71, w: 270 },
          { name: "svm-tfidf", v: 0.58, w: 220 },
          { name: "bnb", v: 0.52, w: 200 },
        ].map((row, i) => (
          <g key={row.name} transform={`translate(0, ${i * 30})`}>
            <rect x="0" y="0" width="380" height="14" rx="2" fill={PANEL} />
            <rect x="0" y="0" width={row.w} height="14" rx="2" fill={row.lead ? ACCENT : LOW} fillOpacity={row.lead ? 1 : 0.55} />
            <text x="392" y="12" fill={row.lead ? INK : MID}>{row.name} · {row.v.toFixed(2)}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function Ecommerce() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full">
      <defs>
        <linearGradient id="g3" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#101216" />
          <stop offset="1" stopColor="#0c0e11" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g3)" />
      {/* a storefront grid — one listing carries the accent */}
      <g>
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 40 + (i % 4) * 180;
          const y = 80 + Math.floor(i / 4) * 180;
          const lead = i === 0;
          return (
            <g key={i}>
              <rect x={x} y={y} width="150" height="150" rx="8" fill={PANEL} stroke={RULE} />
              <rect x={x + 12} y={y + 12} width="126" height="80" rx="4" fill={DEEP} />
              <rect x={x + 12} y={y + 102} width={lead ? 100 : 80} height="5" rx="2.5" fill={lead ? ACCENT : LOW} fillOpacity={lead ? 1 : 0.6} />
              <rect x={x + 12} y={y + 116} width="60" height="5" rx="2.5" fill={RULE} />
              <text x={x + 12} y={y + 140} fontFamily="monospace" fontSize="11" fill={MID}>
                $ {(40 + i * 7).toFixed(2)}
              </text>
            </g>
          );
        })}
      </g>
      <text x="40" y="46" fontFamily="monospace" fontSize="12" fill={LOW}>
        store · next.js · fastapi · mongodb · stripe
      </text>
    </svg>
  );
}

function Safety() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full">
      <defs>
        <linearGradient id="g4" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#101216" />
          <stop offset="1" stopColor="#0c0e11" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g4)" />
      <g transform="translate(280,40)">
        <rect x="0" y="0" width="240" height="420" rx="30" fill={DEEP} stroke={RULE} />
        <rect x="14" y="40" width="212" height="160" rx="10" fill={PANEL} stroke={RULE} />
        <text x="28" y="72" fontFamily="monospace" fontSize="12" fill={LOW}>
          trusted contacts
        </text>
        <g fontFamily="monospace" fontSize="13" fill={MID}>
          <text x="28" y="104">mom</text>
          <text x="28" y="128">asif</text>
          <text x="28" y="152">sara</text>
          <text x="28" y="176" fill={LOW}>altman (not really)</text>
        </g>
        {/* the one live state — the hold button, lit */}
        <circle cx="120" cy="322" r="58" fill={ACCENT} fillOpacity="0.10" />
        <circle cx="120" cy="322" r="42" fill={ACCENT} />
        <text x="120" y="328" textAnchor="middle" fontFamily="monospace" fontSize="13" fill="#06251a" fontWeight="600">
          HOLD
        </text>
      </g>
    </svg>
  );
}

function Vizball() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full">
      <defs>
        <linearGradient id="g5" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#101216" />
          <stop offset="1" stopColor="#0c0e11" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g5)" />
      <g transform="translate(60,80)">
        <line x1="0" y1="280" x2="680" y2="280" stroke={RULE} />
        <line x1="0" y1="0" x2="0" y2="280" stroke={RULE} />
        {/* one bar leads, the rest are neutral steps of the same ramp */}
        {Array.from({ length: 12 }).map((_, i) => {
          const h = Math.round(40 + Math.abs(Math.sin(i * 0.9)) * 220);
          const y = Math.round(280 - h);
          const lead = i === 5;
          return (
            <rect
              key={i}
              x={i * 56 + 8}
              y={y}
              width="36"
              height={h}
              rx="3"
              fill={lead ? ACCENT : MID}
              fillOpacity={lead ? 1 : 0.22 + (i % 3) * 0.06}
            />
          );
        })}
        <text x="0" y="310" fontFamily="monospace" fontSize="12" fill={LOW}>
          period · last 12 weeks
        </text>
      </g>
      <text x="40" y="46" fontFamily="monospace" fontSize="12" fill={LOW}>
        vizball · possession flow · team A
      </text>
    </svg>
  );
}

function Airline() {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full">
      <defs>
        <linearGradient id="g6" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#101216" />
          <stop offset="1" stopColor="#0c0e11" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g6)" />
      <g transform="translate(40,80)">
        <line x1="0" y1="280" x2="720" y2="280" stroke={RULE} />
        <line x1="0" y1="0" x2="0" y2="280" stroke={RULE} />
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <line
            key={v}
            x1="0"
            x2="720"
            y1={280 - v * 240}
            y2={280 - v * 240}
            stroke="rgba(238,240,243,0.04)"
          />
        ))}
        <path
          d={"M0 200 L80 180 L160 220 L240 140 L320 160 L400 100 L480 130 L560 90 L640 110 L720 70 L720 280 L0 280 Z"}
          fill={ACCENT}
          opacity="0.10"
        />
        <path
          d={"M0 200 L80 180 L160 220 L240 140 L320 160 L400 100 L480 130 L560 90 L640 110 L720 70"}
          fill="none"
          stroke={ACCENT}
          strokeWidth="2"
        />
        {[
          [0, 200], [80, 180], [160, 220], [240, 140], [320, 160],
          [400, 100], [480, 130], [560, 90], [640, 110], [720, 70],
        ].map(([x, y]) => (
          <circle key={`${x}`} cx={x} cy={y} r="3" fill={DEEP} stroke={ACCENT} />
        ))}
        <text x="0" y="306" fontFamily="monospace" fontSize="12" fill={LOW}>
          cohort · business class · satisfaction over time
        </text>
      </g>
      <text x="40" y="46" fontFamily="monospace" fontSize="12" fill={LOW}>
        airline · xgboost · roc_auc 0.93
      </text>
    </svg>
  );
}

const RENDERERS: Record<string, () => React.JSX.Element> = {
  "ai-traffic-violation-detection": Traffic,
  "banglish-hate-speech-benchmark": Banglish,
  "boutiqo-bangladesh": Ecommerce,
  "my-safety-app": Safety,
  vizball: Vizball,
  "airline-customer-satisfaction": Airline,
};

export function ProjectThumb({ project, className, large }: Props) {
  const Render = RENDERERS[project.slug] ?? Traffic;
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-t-xl border border-hairline bg-surface",
        large ? "aspect-[16/9]" : "aspect-[16/10]",
        className
      )}
    >
      <Render />
    </div>
  );
}
