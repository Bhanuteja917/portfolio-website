"use client";

import { useRef, type CSSProperties } from "react";
import { Reveal, useScrollVar } from "@/components/Cursor";
import { Obj, type ObjName } from "@/components/Objects";

/* ============================================================
   Experience timeline
   ============================================================ */
const ROLES = [
  {
    company: "UBS",
    location: "Pune, India",
    role: "Software Engineer",
    period: "Aug 2024 — Present",
    current: true,
    bullets: [
      "Engineered a cloud-based resource analytics platform that processes infrastructure usage data across teams, surfacing an estimated $60K in annual cloud cost savings opportunities.",
      "Re-shaped high-throughput .NET Core REST endpoints, cutting average API response times by 30% across critical backend services.",
      "Shipped interactive ReactJS dashboards that turn raw telemetry into something engineering leads actually use to make decisions.",
      "Owned GitLab CI/CD pipelines for automated build, test and deployment workflows, reducing deployment cycle time by 30%.",
    ],
  },
  {
    company: "UBS",
    location: "Pune, India",
    role: "Software Engineer Intern",
    period: "Jan 2024 — Jul 2024",
    current: false,
    bullets: [
      "Designed a responsive enterprise catalog UI in React 18 + TypeScript — 50+ reusable components: forms, data grids, modal dialogs.",
      "Refactored heavy client-side logic into stateless .NET RESTful services, improving unit test coverage by 48%.",
    ],
  },
  {
    company: "Shiv Nadar University",
    location: "Greater Noida, India",
    role: "B.Tech, Computer Science",
    period: "2020 — May 2024",
    current: false,
    bullets: [
      "GPA 8.02. Honorary Shiv Nadar Foundation Scholarship.",
      "Built side-projects through every semester — graduated with a stack I actually wanted to use.",
    ],
  },
];

export function Experience() {
  return (
    <>
      <Reveal>
        <h2 className="display-xl duo" style={{ marginBottom: "clamp(28px, 4vw, 56px)" }}>
          <b>The roles</b>
          <span>that shaped how I build</span>
        </h2>
      </Reveal>
      <div style={{ display: "grid", gap: 16 }}>
        {ROLES.map((r, i) => (
          <Reveal key={i}>
            <article className="card role">
              <div>
                <h3 className="display-md duo">
                  <b>{r.role}</b>
                  <span>{r.company}</span>
                </h3>
                <p className="body-sm text-muted">
                  {r.current && <span className="dot" />}
                  {r.period}
                  <br />
                  {r.location}
                </p>
              </div>
              <ul>
                {r.bullets.map((b, j) => (
                  <li key={j} className="body">
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}

/* ============================================================
   Impact — colour rises like water, to the figure's true share
   ============================================================ */
const TIDES = [
  { v: 30, k: "faster API responses across critical backend services", tint: "#E1D6FF", c: "#8F66FF" },
  { v: 48, k: "better unit test coverage on the enterprise catalog", tint: "#CFF1E9", c: "#3CC9B0" },
];

function Tide({ v, k, tint, c }: (typeof TIDES)[number]) {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, 1, 0.8);
  return (
    <figure
      ref={ref}
      className="tide"
      style={{ background: tint, "--c": c, "--v": v / 100 } as CSSProperties}
    >
      <svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 5 C70 0 130 1 200 5 S330 10 400 4 V100 H0Z" />
      </svg>
      <figcaption>
        <strong className="figure">{v}%</strong>
        {k}
      </figcaption>
    </figure>
  );
}

export function Impact() {
  return (
    <>
      <Reveal className="head">
        <h2 className="display-xl duo">
          <b>Numbers</b>
          <span>from production</span>
        </h2>
        <p className="body-lg">
          What changed at UBS after the work shipped, plus one hackathon I&apos;m still pleased
          about.
        </p>
      </Reveal>
      <Reveal className="bento">
        {TIDES.map((t) => (
          <Tide key={t.v} {...t} />
        ))}
        <div className="stat stat--wide" style={{ background: "#fff" }}>
          <strong className="figure">$60K</strong>
          est. annual cloud-cost savings flagged
        </div>
        <div className="stat" style={{ background: "var(--spot-2)", color: "#fff" }}>
          <strong className="figure">300</strong>
          Top 300 of 10,000+ at AWS AIdeas
        </div>
        <div className="stat stat--slim" style={{ background: "var(--color-ink)", color: "#fff" }}>
          <strong className="figure">2+</strong>
          years in production engineering
        </div>
      </Reveal>
    </>
  );
}

/* ============================================================
   What I Build — one oversized line per area, on the violet field
   ============================================================ */
const BUILD_AREAS: { verb: string; noun: string; art: ObjName; text: string; tags: string[] }[] = [
  {
    verb: "Build",
    noun: "the backend",
    art: "database",
    text: "Services and APIs that stay quick under load and simple to operate.",
    tags: [".NET", "REST APIs", "Performance", "Service design"],
  },
  {
    verb: "Run",
    noun: "the cloud",
    art: "cloud",
    text: "Infrastructure and pipelines that get a change out without drama.",
    tags: ["Azure", "AWS", "CI/CD", "Serverless"],
  },
  {
    verb: "Ship",
    noun: "the interface",
    art: "cursor",
    text: "The interfaces people actually use, typed end to end.",
    tags: ["React", "TypeScript", "Enterprise interfaces"],
  },
];

function Act({ a }: { a: (typeof BUILD_AREAS)[number] }) {
  const ref = useRef<HTMLLIElement>(null);
  useScrollVar(ref, 1, 0);
  return (
    <li ref={ref} className="act">
      <Obj name={a.art} className="act-art" />
      <h3 className="act-line">
        <span>{a.verb}</span> <b>{a.noun}</b>
      </h3>
      <div className="act-text">
        <p className="body-lg">{a.text}</p>
        <ul className="chips">
          {a.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function WhatIBuild() {
  return (
    <section className="acts" data-field="violet">
      <h2 className="display-xl duo center">
        <b>Across the stack,</b>
        <span>on purpose</span>
      </h2>
      <ul>
        {BUILD_AREAS.map((a) => (
          <Act key={a.noun} a={a} />
        ))}
      </ul>
    </section>
  );
}

/* ============================================================
   Skills
   ============================================================ */
const SKILL_GROUPS = [
  {
    title: "Core Engineering",
    gradient: "var(--spot-4)",
    tags: ["C#", ".NET / ASP.NET Core", "REST APIs", "React", "TypeScript", "SQL"],
  },
  {
    title: "Cloud & Delivery",
    gradient: "var(--spot-5)",
    tags: ["Azure", "Azure Functions", "App Service", "GitLab CI/CD"],
  },
  {
    title: "Engineering Practices",
    gradient: "var(--spot-3)",
    tags: ["API Design", "TDD", "Microservices", "Code Review", "Agile / Scrum"],
  },
  {
    title: "Familiar",
    gradient: "var(--spot-2)",
    tags: ["Vue.js", "Bash", "Entity Framework"],
  },
];

const LEARNING_GROUPS = [
  { title: "AI application engineering", tags: ["LangChain", "OpenAI Realtime", "Postgres pgvector"] },
  { title: "Modern web architecture", tags: ["Next.js 15", "RSC", "Tailwind v4"] },
  { title: "TypeScript ecosystem", tags: ["Bun", "Drizzle", "Effect.ts"] },
];

export function Skills() {
  return (
    <>
      <Reveal>
        <h2 className="display-xl duo" style={{ marginBottom: "clamp(28px, 4vw, 56px)" }}>
          <b>What&apos;s in</b>
          <span>the toolbox</span>
        </h2>
      </Reveal>
      <Reveal className="bento bento--zigzag">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} className="kit" style={{ background: g.gradient }}>
            <ul className="blocks">
              {g.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="display-md">{g.title}</h3>
          </div>
        ))}
        <div className="card learning">
          <h3 className="display-md duo">
            <b>Currently</b>
            <span>exploring</span>
          </h3>
          {LEARNING_GROUPS.map((g) => (
            <div key={g.title}>
              <div className="body-sm">{g.title}</div>
              <div className="body text-muted">{g.tags.join(", ")}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </>
  );
}

/* ============================================================
   Recognition
   ============================================================ */
const RECOGNITIONS = [
  {
    icon: "🏆",
    title: "AWS AIdeas — Top 300 of 10,000+",
    issuer: "AWS",
    year: "2025",
    gradient: "var(--spot-1)",
  },
  {
    icon: "🎓",
    title: "Shiv Nadar Foundation Scholarship",
    issuer: "SNU",
    year: "2020 — 2024",
    gradient: "var(--spot-3)",
  },
];

const CERTIFICATIONS = [
  {
    icon: "☁️",
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    year: "2024",
    gradient: "var(--spot-2)",
  },
];

export function Recognition() {
  return (
    <>
      <Reveal>
        <h2 className="display-lg duo" style={{ marginBottom: "clamp(24px, 3vw, 44px)" }}>
          <b>Receipts</b>
          <span>recognition and certifications</span>
        </h2>
      </Reveal>
      <Reveal className="receipts">
        {[...RECOGNITIONS, ...CERTIFICATIONS].map((c) => (
          <div key={c.title} className="card">
            <div className="receipt-icon" style={{ background: c.gradient }} aria-hidden="true">
              {c.icon}
            </div>
            <h3 className="display-md">{c.title}</h3>
            <p className="body-sm text-muted">
              {c.issuer} · {c.year}
            </p>
          </div>
        ))}
      </Reveal>
    </>
  );
}
