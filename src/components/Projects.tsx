"use client";

import {
  useState,
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Reveal } from "@/components/Cursor";
import { Obj, type ObjName } from "@/components/Objects";

export interface DeepDive {
  problem: string;
  contribution: string;
  architecture?: string[];
  decision: string;
  result: string;
}

export interface Project {
  id: string;
  title: string;
  org: string;
  blurb: string;
  tags: string[];
  metrics: { v: string; k: string }[];
  gradient: string;
  kind: string;
  art: ObjName;
  /** Featured projects sit in the card fan; the rest go in the grid below it. */
  featured?: boolean;
  badge?: string;
  links?: { label: string; href: string }[];
  deepDive?: DeepDive;
}

const PROJECTS: Project[] = [
  {
    id: "contract-guard",
    title: "ContractGuard",
    org: "AWS AIdeas Hackathon · 2025",
    blurb:
      "An AI platform that reads any contract and surfaces risk scores, red flags, and plain-English clause explanations — built for India's freelancers and SMBs who can't afford a lawyer. Serverless on AWS, powered by Bedrock.",
    tags: ["AWS Bedrock", "Lambda", "Python", "React", "TypeScript", "DynamoDB", "CDK"],
    metrics: [],
    gradient: "var(--spot-5)",
    kind: "Hackathon",
    art: "terminal",
    featured: true,
    badge: "🏆 Top 300 of 10,000+ submissions",
    links: [
      { label: "Live App ↗", href: "https://d3cel0medhyrga.cloudfront.net/" },
      { label: "GitHub ↗", href: "https://github.com/Bhanuteja917/aideas-contract-guard" },
    ],
    deepDive: {
      problem:
        "India's freelancers and SMBs sign contracts they can't afford a lawyer to review — and the risk hides in the fine print.",
      contribution:
        "Built the platform end-to-end: the serverless AWS backend, the Bedrock-powered contract analysis pipeline, and the React frontend that surfaces risk scores and plain-English clause explanations.",
      architecture: ["React UI", "API Gateway", "Lambda", "AWS Bedrock", "DynamoDB / S3"],
      decision:
        "Lambda + API Gateway for a pay-per-use serverless backend since traffic is bursty and unpredictable. Bedrock so the underlying model stays managed and swappable. DynamoDB for low-latency reads on parsed clause data. CDK to keep the whole stack as versioned, reproducible infrastructure.",
      result: "Top 300 of 10,000+ submissions at the AWS AIdeas Hackathon.",
    },
  },
  {
    id: "ubs-resource",
    title: "Resource analytics platform",
    org: "UBS · 2024 — now",
    blurb:
      "A cloud-resource observability tool that ingests infra usage signals across teams and surfaces where the money is leaking.",
    tags: [".NET Core", "ReactJS", "Azure", "GitLab CI"],
    metrics: [
      { v: "$60K", k: "est. annual cloud cost savings flagged" },
      { v: "30%", k: "API response time improvement" },
    ],
    gradient: "var(--spot-1)",
    kind: "Internal platform",
    art: "cloud",
    featured: true,
    deepDive: {
      problem:
        "UBS infrastructure spend was hard to attribute — usage signals were scattered across teams with no single view of where cloud budget was going.",
      contribution:
        "Owned the platform end-to-end: the .NET Core ingestion services, the data model for infra usage signals, and the ReactJS dashboards that surface cost and performance data to engineering leads.",
      decision:
        "Re-shaped the high-throughput REST endpoints rather than standing up a separate analytics database — kept the system simpler to operate once the queries were right-sized.",
      result: "Flagged an estimated $60K in annual cloud cost savings opportunities and cut API response times by 30%.",
    },
  },
  {
    id: "catalog-ui",
    title: "Enterprise catalog UI",
    org: "UBS · 2024",
    blurb:
      "Responsive catalog interface with 50+ reusable components — forms, data grids, modal dialogs — typed end-to-end, cutting duplicated UI implementation across enterprise workflows.",
    tags: ["React 18", "TypeScript", ".NET REST"],
    metrics: [
      { v: "50+", k: "reusable components" },
      { v: "+48%", k: "unit test coverage" },
    ],
    gradient: "var(--spot-4)",
    kind: "Enterprise UI",
    art: "cursor",
  },
  {
    id: "resume-builder",
    title: "Resume Builder",
    org: "2023",
    blurb:
      "Vue 3 + Pinia front, Node back, Adobe PDF Services for the export. Templates that don't look like 2008.",
    tags: ["Vue.js", "Pinia", "Node.js", "Adobe PDF"],
    metrics: [],
    gradient: "var(--spot-3)",
    kind: "Side project",
    art: "terminal",
  },
  {
    id: "setstack-gym-tracker",
    title: "SetStack",
    org: "2026",
    blurb:
      "A workout log installed as a PWA straight from Safari — plan your week, log sets at the gym with no signal, and sync to Postgres once you're back online. Pre-fills your next set from last time and tracks an estimated 1RM per exercise.",
    tags: ["Next.js", "Prisma", "Neon Postgres", "PWA"],
    metrics: [{ v: "840+", k: "exercises in the built-in library" }],
    gradient: "var(--spot-2)",
    kind: "Side project",
    art: "database",
    featured: true,
    links: [{ label: "GitHub ↗", href: "https://github.com/Bhanuteja917/gym-tracker" }],
  },
  {
    id: "grounded-chatbot",
    title: "Grounded",
    org: "2026",
    blurb:
      "An embeddable chatbot that answers shopper questions — price, specs, stock, comparisons — strictly from a store's own CSV catalog. Cites the SKU for every answer, and says so when something isn't in the catalog instead of guessing.",
    tags: ["FastAPI", "Claude API", "Hybrid RAG", "Python"],
    metrics: [
      { v: "20/20", k: "accuracy-test answers correct" },
      { v: "5/5", k: "correct fallback refusals" },
    ],
    gradient: "var(--spot-3)",
    kind: "Freelance",
    art: "braces",
    featured: true,
  },
  {
    id: "techshorts",
    title: "TechShorts",
    org: "2026",
    blurb:
      "A B2B tech news platform delivering 60-second reads across 14 categories — AI, fintech, cybersecurity, cloud and more. Built and maintained end-to-end as a founding member of IntelliFunnel Labs.",
    tags: ["Next.js", "Supabase", "LLM API Integration", "SEO"],
    metrics: [],
    gradient: "var(--spot-4)",
    kind: "Freelance",
    art: "cursor",
    featured: true,
    links: [{ label: "Live App ↗", href: "https://techshorts.io" }],
  },
  {
    id: "circuit-event-finder",
    title: "Circuit",
    org: "2026",
    blurb:
      "A directory that helps B2B tech teams find conferences, vendor days and roundtables worth attending — filter by goal, region, month and intent, subscribe via calendar or RSS. Built and maintained as part of IntelliFunnel Labs.",
    tags: ["Next.js", "Supabase", "PostgreSQL", "TypeScript"],
    metrics: [],
    gradient: "var(--spot-2)",
    kind: "Freelance",
    art: "cloud",
  },
  {
    id: "intellifunnel-hr-portal",
    title: "HR & Onboarding Portal",
    org: "2026",
    blurb:
      "Internal HR portal for IntelliFunnel Labs — one secure place for HR and managers to handle employee records, onboarding and training, with role-based access so each user sees only what they need.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Auth"],
    metrics: [],
    gradient: "var(--spot-5)",
    kind: "Freelance",
    art: "database",
  },
  {
    id: "intellifunnel-console",
    title: "Admin / Client / Partner Console",
    org: "2026",
    blurb:
      "Central console for IntelliFunnel Labs' B2B lead-gen platform — one admin portal to run the operation, plus separate client and partner portals with role-based access over shared data, each seeing only their own information.",
    tags: ["React", "TypeScript", "Dashboard", "Auth"],
    metrics: [],
    gradient: "var(--spot-1)",
    kind: "Freelance",
    art: "braces",
  },
  {
    id: "this-site",
    title: "This portfolio",
    org: "2026",
    blurb:
      "Hand-built with Next.js. Custom cursor, magnetic buttons, scroll reveals. Because portfolios should be portfolios.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    metrics: [],
    gradient: "var(--spot-3)",
    kind: "Built this site",
    art: "cursor",
  },
];

const FEATURED = PROJECTS.filter((p) => p.featured);
const MORE = PROJECTS.filter((p) => !p.featured);

function ProjectLinks({ p, className }: { p: Project; className: string }) {
  return p.links?.map((l) => (
    <a
      key={l.href}
      href={l.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${className}`}
    >
      {l.label}
    </a>
  ));
}

/* ============================================================
   ProjectFan — shuffle through the featured projects
   ============================================================ */
function ProjectFan({ onOpen }: { onOpen: (p: Project) => void }) {
  const n = FEATURED.length;
  const [sel, setSel] = useState(0);
  const swipe = useRef<number | null>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const p = FEATURED[sel];

  const go = (by: number, focus = false) => {
    const next = (sel + by + n) % n;
    setSel(next);
    if (focus) cards.current[next]?.focus();
  };
  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go(e.key === "ArrowRight" ? 1 : -1, true);
  };
  const onUp = (e: ReactPointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <div className="fan-wrap">
      <div
        className="fan"
        role="group"
        aria-label="Featured projects"
        onKeyDown={onKey}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") swipe.current = e.clientX;
        }}
        onPointerUp={onUp}
      >
        {FEATURED.map((f, i) => {
          // Signed distance from the chosen card, wrapping round the ends.
          const half = Math.floor(n / 2);
          const d = ((i - sel + half + n) % n) - half;
          return (
            <button
              key={f.id}
              ref={(el) => {
                cards.current[i] = el;
              }}
              type="button"
              className="fan-card"
              data-cursor={d === 0 ? "case study" : "pick"}
              aria-label={d === 0 ? `Open case study: ${f.title}` : `Show ${f.title}`}
              aria-current={d === 0}
              onClick={() => (d === 0 ? onOpen(f) : setSel(i))}
              style={
                {
                  background: f.gradient,
                  zIndex: 10 - Math.abs(d),
                  "--d": d,
                  "--ad": Math.abs(d),
                } as CSSProperties
              }
            >
              <Obj name={f.art} />
              <b>{f.title}</b>
              <span>{f.kind}</span>
            </button>
          );
        })}
      </div>

      <div className="fan-info" aria-live="polite">
        <div key={p.id} className="fan-swap">
          <div className="caption text-muted">{p.badge ?? p.org}</div>
          <p className="body-lg">{p.blurb}</p>
          {p.metrics.length > 0 && (
            <p className="body-sm">
              {p.metrics.map((m) => (
                <span key={m.k} className="fan-metric">
                  <b>{m.v}</b> {m.k}
                </span>
              ))}
            </p>
          )}
        </div>
        <div className="row row--center">
          <button
            type="button"
            className="btn btn--round"
            aria-label="Previous project"
            onClick={() => go(-1)}
          >
            ←
          </button>
          <button type="button" className="btn btn--primary" onClick={() => onOpen(p)}>
            Open case study
          </button>
          <ProjectLinks p={p} className="btn--on-field" />
          <button
            type="button"
            className="btn btn--round"
            aria-label="Next project"
            onClick={() => go(1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ProjectCard — a tile in the grid
   ============================================================ */
function ProjectCard({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  return (
    <article className="tile" data-cursor="case study" style={{ background: p.gradient }}>
      <Obj name={p.art} className="tile-art" />
      <div className="tile-body">
        <div className="body-sm">
          {p.kind} · {p.org}
        </div>
        <h3 className="display-md">
          {/* The button's ::after covers the tile, so the whole card is clickable. */}
          <button type="button" className="tile-open" onClick={() => onOpen(p)}>
            {p.title}
          </button>
        </h3>
        <p className="body">{p.blurb}</p>
        <ul className="chips">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {p.links && (
          <div className="row tile-links">
            <ProjectLinks p={p} className="btn--glass" />
          </div>
        )}
      </div>
    </article>
  );
}

/* ============================================================
   DeepDive — technical case-study block inside the modal
   ============================================================ */
function ArchitectureFlow({ stages }: { stages: string[] }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 10,
        marginBottom: 24,
      }}
    >
      {stages.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              background: "var(--color-canvas)",
              border: "1px solid var(--color-hairline)",
              borderRadius: 12,
              padding: "10px 16px",
              fontFamily: "var(--font-body, system-ui)",
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "-0.12px",
              color: "var(--color-ink)",
              whiteSpace: "nowrap",
            }}
          >
            {s}
          </div>
          {i < stages.length - 1 && (
            <span className="text-muted" aria-hidden="true">
              →
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function DeepDive({ d }: { d: DeepDive }) {
  const rows: { label: string; text: string }[] = [
    { label: "Problem", text: d.problem },
    { label: "My contribution", text: d.contribution },
    { label: "Key technical decision", text: d.decision },
    { label: "Result", text: d.result },
  ];

  return (
    <div style={{ marginBottom: 24 }}>
      <div className="caption text-muted" style={{ marginBottom: 16 }}>
        Technical deep dive
      </div>
      {d.architecture && <ArchitectureFlow stages={d.architecture} />}
      <div style={{ display: "grid", gap: 18 }}>
        {rows.map((r) => (
          <div key={r.label}>
            <div className="body-sm text-muted" style={{ marginBottom: 4 }}>
              {r.label}
            </div>
            <div className="body" style={{ color: "var(--color-ink)" }}>
              {r.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   ProjectModal
   ============================================================ */
export function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!p) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocused.current?.focus();
    };
  }, [p, onClose]);

  if (!p) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} case study`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(23,19,31,0.55)",
        backdropFilter: "blur(18px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 3vw, 30px)",
        animation: "fade-in 220ms cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--color-surface-1)",
          borderRadius: 30,
          padding: "clamp(16px, 3vw, 30px)",
          maxWidth: 760,
          width: "100%",
          maxHeight: "90vh",
          outline: "none",
          overflowY: "auto",
          boxShadow: "0 30px 80px rgba(23,10,60,0.4)",
        }}
      >
        <div
          style={{
            aspectRatio: "21/9",
            borderRadius: 20,
            background: p.gradient,
            marginBottom: 28,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Obj name={p.art} style={{ position: "absolute", top: "10%", height: "80%", width: "auto" }} />
          <div className="ribs" style={{ left: "72%" }} />
        </div>
        <div className="caption text-muted" style={{ marginBottom: 10 }}>
          {p.kind} · {p.org}
        </div>
        <h2 className="display-lg" style={{ marginBottom: 18, maxWidth: 600 }}>
          {p.title}
        </h2>
        <p className="body-lg text-muted" style={{ marginBottom: 24, maxWidth: 600 }}>
          {p.blurb}
        </p>
        {p.metrics.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 12,
              marginBottom: 24,
            }}
          >
            {p.metrics.map((m, i) => (
              <div
                key={i}
                style={{
                  background: "var(--color-canvas)",
                  border: "1px solid var(--color-hairline)",
                  borderRadius: 16,
                  padding: 18,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 750,
                    fontSize: 32,
                    fontStretch: "125%",
                    letterSpacing: "-0.03em",
                    color: "var(--color-ink)",
                  }}
                >
                  {m.v}
                </div>
                <div className="body-sm text-muted" style={{ marginTop: 4 }}>
                  {m.k}
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        {p.deepDive && <DeepDive d={p.deepDive} />}

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {p.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              {l.label}
            </a>
          ))}
          <button className="btn btn--primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Projects
   ============================================================ */
export function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <>
      <div className="container">
        <Reveal>
          <h2 className="display-xl duo center">
            <b>Shuffle through</b>
            <span>what I&apos;ve shipped</span>
          </h2>
        </Reveal>
      </div>
      <ProjectFan onOpen={onOpen} />
      <div className="container">
        <Reveal>
          <h3 className="display-lg duo" style={{ marginBottom: "clamp(28px, 4vw, 52px)" }}>
            <b>And the rest</b>
            <span>of the workbench</span>
          </h3>
        </Reveal>
        <Reveal className="bento bento--zigzag">
          {MORE.map((p) => (
            <ProjectCard key={p.id} p={p} onOpen={onOpen} />
          ))}
        </Reveal>
      </div>
    </>
  );
}
