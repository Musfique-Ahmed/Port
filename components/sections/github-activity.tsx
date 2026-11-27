import {
  getRecentRepos,
  getProfile,
  buildHeatmapGrid,
  fetchContributionGraphQL,
  fetchContributionCountsViaApi,
  fetchAllTimeCommits,
  countsToLevels,
  scrapeContributionLevels,
  totalCommits,
  type GitHubRepo,
  type GitHubProfile,
} from "@/lib/github";
import { FadeUp, Stagger, Item } from "@/components/motion/reveal";
import { SectionHeader } from "./section-header";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Force this section to render at request time with 1-hour revalidation.
export const revalidate = 3600;

function fmtRelative(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - then);
  const day = 24 * 60 * 60 * 1000;
  if (diff < day) return "today";
  if (diff < 2 * day) return "yesterday";
  if (diff < 30 * day) return `${Math.floor(diff / day)}d ago`;
  if (diff < 365 * day) return `${Math.floor(diff / (30 * day))}mo ago`;
  return `${Math.floor(diff / (365 * day))}y ago`;
}

function LanguageDot({ lang }: { lang: string | null }) {
  // A tiny visual cue per language. Not exhaustive — only the common ones.
  const COLORS: Record<string, string> = {
    TypeScript: "#3178C6",
    JavaScript: "#F7DF1E",
    Python: "#3572A5",
    Java: "#B07219",
    "C++": "#F34B7D",
    C: "#555555",
    Go: "#00ADD8",
    Rust: "#DEA584",
    Ruby: "#701516",
    HTML: "#E34C26",
    CSS: "#563D7C",
    Shell: "#89E051",
    Jupyter: "#DA5B0B",
    Dart: "#00B4AB",
    Swift: "#F05138",
    Kotlin: "#A97BFF",
  };
  const color = (lang && COLORS[lang]) ?? "#71717A";
  return (
    <span
      className="inline-block h-2 w-2 rounded-full"
      style={{ backgroundColor: color }}
      aria-hidden
    />
  );
}

function HeatmapGrid({
  grid,
}: {
  grid: ReturnType<typeof buildHeatmapGrid>;
}) {
  return (
    <div className="flex w-full gap-1">
      {grid.map((col, i) => (
        <div key={i} className="flex min-w-0 flex-1 flex-col gap-1">
          {col.map((cell) => (
            <div
              key={cell.date}
              title={`${cell.date} · ${cell.count} commit${cell.count === 1 ? "" : "s"}`}
              className={cn(
                "aspect-square w-full rounded-[2px] transition-colors duration-150",
                HEATMAP_LEVEL_CLASS[cell.level]
              )}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// The contribution calendar is the one bright object on the page. The steps
// are the same green as the accent, from an empty cell that sits just above
// the card surface to the one day that is genuinely lit. The colours live in
// CSS variables so the light theme gets its own ramp rather than a black grid.
const HEATMAP_LEVEL_CLASS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[var(--heat-0)]", // empty — one step above the card surface
  1: "bg-[var(--heat-1)]", // faint
  2: "bg-[var(--heat-2)]", // present
  3: "bg-[var(--heat-3)]", // strong
  4: "bg-[var(--heat-4)]", // the lit cell
};

async function HeatmapBlock() {
  // Prefer scraping the contribution SVG (more complete data), fall back to
  // the Events API aggregation, fall back to nothing.
  // Three data sources, fetched in parallel:
//   1. GraphQL: canonical contribution graph (token-authenticated, same
//      data GitHub's profile page hydrates to). Includes the year total.
//   2. Stats API: top-12 repos aggregated (fallback).
//   3. HTML scrape: pre-hydration, often stale (last resort).
  const [graph, statsCounts, scraped] = await Promise.all([
    fetchContributionGraphQL(),
    fetchContributionCountsViaApi(),
    scrapeContributionLevels(),
  ]);

  // Prefer GraphQL (canonical); fall back to Stats API (top repos only);
  // then to HTML scrape (often stale); then to nothing.
  const rawCounts = graph?.dailyCounts ?? statsCounts ?? null;
  const dayCounts: Map<string, number> = rawCounts
    ? countsToLevels(rawCounts)
    : (scraped ?? new Map<string, number>());

  // Year total from GraphQL (canonical); no fallback because the year
  // total isn't critical and a wrong number looks worse than no number.
  const yearTotal = graph?.totalContributions ?? null;

  // Grid spans the full data range (data-driven, not fixed-width).
  const grid = buildHeatmapGrid(dayCounts);
  const hasActivity =
    dayCounts.size > 0 && Array.from(dayCounts.values()).some((v) => v > 0);

  // Build month labels along the top axis — one entry per column,
  // with `firstInMonth` flagging the first column of each new month
  // so only that one prints the label and the rest are blank (used as
  // flex spacers that line up with the heatmap columns below).
  const monthLabels: { col: number; label: string; firstInMonth: boolean }[] = [];
  let lastMonth = "";
  grid.forEach((col, i) => {
    const m = new Date(col[0].date).toLocaleString("en-US", { month: "short" });
    if (m !== lastMonth) {
      monthLabels.push({ col: i, label: m, firstInMonth: true });
      lastMonth = m;
    } else {
      monthLabels.push({ col: i, label: m, firstInMonth: false });
    }
  });

  return (
    <div className="rounded-xl border border-hairline bg-surface p-6 md:p-7">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h3 className="text-[15px] font-medium text-foreground">Contribution calendar</h3>
          <p className="mt-1 text-[13px] text-muted-3">
            Last 12 months of public commits
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div className="font-mono text-[28px] leading-none tabular-nums text-accent">
            {yearTotal !== null ? yearTotal.toLocaleString() : "—"}
          </div>
          <div className="mt-1.5 text-[12px] text-muted-3">
            contributions, last year
          </div>
        </div>
      </div>

      <div className="mt-6">
        {/* Month labels: one flex column per week, matching the heatmap
            cells below so each label sits over the week it names. */}
        <div className="mb-2 ml-10 flex items-end">
          {monthLabels.map((m, i) => (
            <div key={i} className="flex-1 font-mono text-[10px] text-muted-3">
              {m.firstInMonth ? m.label : "\u00a0"}
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          {/* Day labels */}
          <div className="flex shrink-0 flex-col gap-1 font-mono text-[10px] text-muted-3">
            <span className="h-3">Mon</span>
            <span className="h-3" />
            <span className="h-3">Wed</span>
            <span className="h-3" />
            <span className="h-3">Fri</span>
            <span className="h-3" />
          </div>
          <HeatmapGrid grid={grid} />
        </div>
        {/* Legend */}
        <div className="mt-4 flex items-center justify-end gap-1 text-[11px] text-muted-3">
          <span className="mr-1.5">Fewer</span>
          {([0, 1, 2, 3, 4] as const).map((l) => (
            <span
              key={l}
              className={cn("h-3 w-3 rounded-[2px]", HEATMAP_LEVEL_CLASS[l])}
            />
          ))}
          <span className="ml-1.5">More</span>
        </div>
      </div>

      {!hasActivity && (
        <p className="mt-4 rounded-lg border border-hairline bg-surface-2 px-3 py-2.5 text-[13px] text-muted-1">
          Couldn&apos;t read the contributions graph right now. Visit{" "}
          <a
            href="https://github.com/Musfique-Ahmed"
            target="_blank"
            rel="noreferrer"
            className="text-accent-fg underline-offset-4 hover:underline"
          >
            the profile
          </a>{" "}
          directly.
        </p>
      )}

      <div className="mt-5 border-t border-hairline pt-4">
        <p className="text-[12px] text-muted-3">
          Pulled live from{" "}
          <a
            href="https://github.com/Musfique-Ahmed"
            target="_blank"
            rel="noreferrer"
            className="text-muted-1 underline-offset-4 hover:text-foreground hover:underline"
          >
            github.com/Musfique-Ahmed
          </a>{" "}
          · refreshes hourly
        </p>
      </div>
    </div>
  );
}

function ProfileStrip({
  profile,
  totalCommitsCount,
}: {
  profile: GitHubProfile | null;
  totalCommitsCount: number | null;
}) {
  if (!profile) return null;
  const since = new Date(profile.created_at).getFullYear();

  // Three tiles, populated entirely from the live getProfile() response
  // (refreshes hourly via Next route revalidation) plus the GraphQL
  // all-time-commits pipeline (totalCommitsCount).
  const tiles: { label: string; value: string }[] = [
    { label: "On GitHub since", value: String(since) },
    { label: "Public repos", value: profile.public_repos.toLocaleString() },
    { label: "Followers", value: profile.followers.toLocaleString() },
    {
      label: "Total commits",
      value: totalCommitsCount !== null ? totalCommitsCount.toLocaleString() : "—",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {tiles.map((t) => (
        <div
          key={t.label}
          className="rounded-xl border border-hairline bg-surface px-4 py-4"
        >
          <div className="text-[12px] text-muted-3">{t.label}</div>
          <div className="mt-1.5 font-mono text-[20px] leading-none tabular-nums text-foreground">
            {t.value}
          </div>
        </div>
      ))}
    </div>
  );
}

function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <Link
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-xl border border-hairline bg-surface p-5 transition-colors duration-150 hover:bg-surface-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Github className="h-4 w-4 shrink-0 text-muted-3" strokeWidth={1.5} />
          <span className="truncate font-mono text-[13px] text-foreground">
            {repo.name}
          </span>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-muted-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
      <p className="mt-3 line-clamp-3 min-h-[3.6em] text-[13px] leading-relaxed text-muted-1">
        {repo.description || "No description yet."}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        <div className="flex items-center gap-2 text-[13px] text-muted-1">
          <LanguageDot lang={repo.language} />
          <span>{repo.language ?? "—"}</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums text-muted-3">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5" strokeWidth={1.5} />
            {repo.stargazers_count}
          </span>
          <span className="flex items-center gap-1">
            <GitFork className="h-3.5 w-3.5" strokeWidth={1.5} />
            {repo.forks_count}
          </span>
        </div>
      </div>
      <div className="mt-3 border-t border-hairline pt-3 text-[12px] text-muted-3">
        Updated {fmtRelative(repo.pushed_at)}
      </div>
    </Link>
  );
}

export async function GitHubActivity() {
  // Server component fetches in parallel.
  const [profile, repos, graph, statsCounts, allTimeCommits] =
    await Promise.all([
      getProfile(),
      getRecentRepos(6),
      fetchContributionGraphQL(),
      fetchContributionCountsViaApi(),
      fetchAllTimeCommits(),
    ]);

  // Total commits across the user's full GitHub lifetime. Source
  // priority: GraphQL all-time window (canonical, matches
  // github-readme-stats include_all_commits=true) → 12-month GraphQL
  // total → Stats API aggregation → null. The heatmap above uses the
  // 12-month number (412) — the strip below uses the all-time number
  // (1.6k).
  const totalCommitsCount =
    allTimeCommits ??
    graph?.totalContributions ??
    (statsCounts ? totalCommits(statsCounts) : null);

  return (
    <section className="relative pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="container">
        <FadeUp>
          <SectionHeader
            eyebrow="Open source"
            title="What I ship in public"
            description="Live from the GitHub API — refreshed hourly."
          />
        </FadeUp>

        {/* Live stats — pulled from the GitHub Profile API (refreshes
            hourly via route revalidation). The numbers update
            automatically whenever getProfile() returns new data. */}
        <FadeUp className="mt-10">
          <ProfileStrip
            profile={profile}
            totalCommitsCount={totalCommitsCount}
          />
        </FadeUp>

        {/* Contribution heatmap — server-rendered from canonical GitHub
            data (GraphQL when a token is present, else HTML scrape). */}
        <FadeUp className="mt-5">
          <HeatmapBlock />
        </FadeUp>

        <div className="mt-14">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="text-[15px] font-medium text-foreground">Recent repositories</h3>
            <a
              href="https://github.com/Musfique-Ahmed?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="text-[13px] text-muted-1 underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              All repositories
            </a>
          </div>
          <Stagger>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.length > 0 ? (
                repos.map((repo) => (
                  <Item key={repo.id}>
                    <FadeUp y={12}>
                      <RepoCard repo={repo} />
                    </FadeUp>
                  </Item>
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center gap-3 rounded-xl border border-hairline p-10 text-center">
                  <div className="text-[13px] text-muted-2">
                    GitHub API rate-limited
                  </div>
                  <p className="max-w-sm text-[14px] leading-relaxed text-muted-1">
                    The unauthenticated GitHub API allows 60 requests/hour.
                    Add a <code className="font-mono text-[13px] text-accent-fg">GITHUB_TOKEN</code> env
                    var (a classic PAT with no scopes is enough) to lift this
                    to 5,000/hour.
                  </p>
                  <a
                    href="https://github.com/Musfique-Ahmed?tab=repositories"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] text-accent-fg underline-offset-4 hover:underline"
                  >
                    All repositories on GitHub
                  </a>
                </div>
              )}
            </div>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
