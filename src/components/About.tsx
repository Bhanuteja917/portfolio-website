"use client";

import { useState } from "react";
import { Reveal } from "@/components/Cursor";

/* ============================================================
   About
   ============================================================ */
export function About() {
  return (
    <Reveal>
      <div
        className="about-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}
      >
        <div>
          <h2 className="display-xl duo">
            <b>Hi, I&apos;m</b>
            <span>Bhanu.</span>
          </h2>
        </div>
        <div style={{ paddingTop: 10 }}>
          <p className="body-lg" style={{ marginBottom: 20, color: "var(--color-ink)" }}>
            I&apos;m a software engineer based in Pune. By day I build cloud platforms at UBS
            — APIs in{" "}
            <span style={{ color: "var(--color-accent)" }}>.NET</span>, dashboards in{" "}
            <span style={{ color: "var(--color-accent)" }}>React</span>, the wiring in
            between. By night I&apos;m usually deep in something AI-related, or watching anime, or
            losing badly at badminton.
          </p>
          <p className="body-lg text-muted" style={{ marginBottom: 20 }}>
            I like the boring parts (CI, types, error handling) as much as the fun ones.
          </p>
          <p className="body-lg text-muted">
            Before UBS I studied CS at Shiv Nadar University. Before that I was the kid who stayed
            up rewriting his portfolio site instead of sleeping. Some things don&apos;t change.
          </p>
        </div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .about-grid > div:last-child { padding-top: 0 !important; }
        }
      `}</style>
    </Reveal>
  );
}

/* ============================================================
   How I Build — answers as a chat
   ============================================================ */
const QUESTIONS = [
  {
    q: "What's your philosophy in one line?",
    a: "Ship the small thing this week. Make it good enough that the next one wants to exist.",
  },
  {
    q: "How big are your PRs?",
    a: "Small. Easier to review, easier to revert, easier to reason about.",
  },
  {
    q: "Do you write tests?",
    a: "When they earn their keep — confidence at the boundaries, not coverage for its own sake.",
  },
  { q: "What goes in a comment?", a: "Why, not what. The code already says what." },
  {
    q: "Are you open to collaborating?",
    a: "Day-job is full-time at UBS, but evenings and weekends are open for side-projects, especially anything in AI, dev tools or cloud cost optimization. Same for OSS: .NET, React and developer-tools repos. PRs > issues.",
  },
  {
    q: "Can you pair on a nasty bug?",
    a: "If you're stuck on a tricky perf problem in .NET or a gnarly React state bug, I'll show up. Occasional 2 AM debug calls included.",
  },
];

export function HowIBuild() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Reveal>
      <h2 className="display-xl duo center">
        <b>Ask me</b>
        <span>how I build</span>
      </h2>
      <div className="chat">
        {QUESTIONS.map((x, i) => {
          const on = open === i;
          return (
            <div key={x.q} className={`qa ${on ? "is-open" : ""}`}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`qa-${i}`}
                onClick={() => setOpen(on ? null : i)}
              >
                {x.q}
                <i aria-hidden="true" />
              </button>
              <div id={`qa-${i}`} className="qa-answer" inert={!on}>
                <div>
                  <p>
                    <i aria-hidden="true">b</i>
                    <span>{x.a}</span>
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}

/* ============================================================
   Now
   ============================================================ */
const NOW_ITEMS = [
  {
    label: "Building",
    title: "An AI tool to summarize Azure cost anomalies.",
    sub: "Weekend hack. Claude + Functions + a dashboard.",
    gradient: "var(--spot-1)",
  },
  {
    label: "Watching",
    title: "Jujutsu Kaisen S2 (rewatch). Death Note is forever top-3.",
    sub: "Naruto chapter binges happen often.",
    gradient: "var(--spot-3)",
  },
  {
    label: "Playing",
    title: "Badminton — 3 evenings a week.",
    sub: "Smash needs work. Net play is fine.",
    gradient: "var(--spot-2)",
  },
  {
    label: "Reading",
    title: "Designing Data-Intensive Applications.",
    sub: "Slow read. Worth it.",
    gradient: "var(--spot-4)",
  },
];

export function Now() {
  return (
    <Reveal>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 32,
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>
            <span className="dot" />
            <span>Now · updated this week</span>
          </div>
          <h2 className="display-xl duo">
            <b>What I&apos;m into</b>
            <span>right now</span>
          </h2>
        </div>
        <div className="caption text-muted">May 2026</div>
      </div>

      <div
        className="now-grid"
        style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}
      >
        {NOW_ITEMS.map((it, i) => (
          <Reveal key={i} delay={i * 60}>
            <div
              className="card"
              style={{
                padding: 30,
                minHeight: 220,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 24,
                }}
              >
                <span className="caption text-muted">{it.label}</span>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: it.gradient,
                                      }}
                />
              </div>
              <div>
                <div
                  className="display-md"
                  style={{ marginBottom: 8 }}
                >
                  {it.title}
                </div>
                <div className="body-sm text-muted">{it.sub}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`
        @media (max-width: 820px) {
          .now-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Reveal>
  );
}

/* ============================================================
   Stack list
   ============================================================ */
const STACK_LINES = [
  { k: "Editor", v: "VS Code, Rider for .NET deep work" },
  { k: "Terminal", v: "iTerm2 + zsh + Starship" },
  { k: "Cloud", v: "Azure mostly, AWS occasionally" },
  { k: "Notes", v: "Obsidian + a stack of paper notebooks" },
  { k: "Music while coding", v: "Lofi, Hans Zimmer, anime OSTs" },
  { k: "Coffee", v: "Black filter. No fuss." },
];

export function StackList() {
  return (
    <Reveal>
      <div
        className="stack-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}
      >
        <div>
          <h2 className="display-xl duo">
            <b>The boring</b>
            <span>details</span>
          </h2>
          <p className="body-lg text-muted" style={{ maxWidth: 420, marginTop: 20 }}>
            Tools matter less than habits. But here are the ones I keep coming back to.
          </p>
        </div>
        <div
          style={{
            background: "var(--color-surface-1)",
            borderRadius: "var(--radius-xxl)",
            overflow: "hidden",
          }}
        >
          {STACK_LINES.map((l, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(96px, 180px) 1fr",
                padding: "18px 24px",
                borderBottom:
                  i < STACK_LINES.length - 1 ? "1px solid var(--color-hairline-soft)" : "none",
                gap: 20,
                alignItems: "baseline",
              }}
            >
              <div className="caption text-muted">{l.k}</div>
              <div className="body" style={{ color: "var(--color-ink)" }}>
                {l.v}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .stack-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </Reveal>
  );
}
