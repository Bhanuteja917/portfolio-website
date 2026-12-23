"use client";

import { Magnetic, Reveal } from "@/components/Cursor";
import { Obj } from "@/components/Objects";
import { RESUME_URL } from "@/lib/constants";

const EMAIL = "bhanutejach9@gmail.com";
const GITHUB = "https://github.com/bhanuteja917";
const LINKEDIN = "https://www.linkedin.com/in/bhanuteja917/";

/* ============================================================
   Contact — the closing card
   ============================================================ */
export function Contact() {
  return (
    <Reveal>
      <div className="closing">
        <div className="closing-copy">
          <h2 className="display-xl duo">
            <b>Let&apos;s build something</b>
            <span>together</span>
          </h2>
          <p className="body-lg">
            Open to Software Engineering roles — the fastest way to reach me is email. I read
            everything; I reply to most.
          </p>
          <div className="row">
            <Magnetic>
              <a href={`mailto:${EMAIL}`} className="btn btn--big btn--primary" data-cursor="say hi">
                {EMAIL}
              </a>
            </Magnetic>
          </div>
          <div className="row">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              GitHub
            </a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              Résumé
            </a>
          </div>
        </div>
        <div className="closing-art" aria-hidden="true">
          <Obj name="terminal" />
          <Obj name="cursor" />
          <div className="ribs" />
        </div>
      </div>
    </Reveal>
  );
}

/* ============================================================
   Footer
   ============================================================ */
const FOOTER_LINKS = [
  { k: "Work", href: "#work" },
  { k: "Experience", href: "#experience" },
  { k: "About", href: "#about" },
  { k: "Now", href: "#now" },
  { k: "Playground", href: "#playground" },
  { k: "Contact", href: "#contact" },
  { k: "GitHub", href: GITHUB },
  { k: "LinkedIn", href: LINKEDIN },
  { k: "Email", href: `mailto:${EMAIL}` },
];

export function Footer() {
  return (
    <footer className="footer" data-field="ink">
      <div className="container">
        <div className="footer-top">
          <p className="display-md duo">
            <b>Cloud platforms, slick UIs,</b>
            <span>and the wiring between</span>
          </p>
          <nav aria-label="Footer">
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.k}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
              >
                {l.k}
              </a>
            ))}
          </nav>
        </div>
        <div className="wordmark" aria-hidden="true">
          bhanu
        </div>
        <p className="body-sm footer-note">
          © 2026 Bhanuteja Chintha · Archivo + Inter · Built with Next.js 16
        </p>
      </div>
    </footer>
  );
}
