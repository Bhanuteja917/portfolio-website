"use client";

import { useEffect, useState } from "react";
import { Magnetic } from "@/components/Cursor";

interface NavProps {
  active: string;
  onNav: (name: string) => void;
}

const NAV_ITEMS = ["Work", "Experience", "About", "Contact"];

export function Nav({ active, onNav }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navigate = (name: string) => {
    setMobileOpen(false);
    onNav(name);
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            navigate("Top");
          }}
          data-cursor="home"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "-1.1px",
            color: "var(--color-ink)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "var(--color-ink)",
              color: "var(--color-canvas)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "-0.8px",
            }}
          >
            b
          </span>
          bhanu
        </a>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              className={`nav-link ${active === item ? "is-active" : ""}`}
              onClick={() => navigate(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <Magnetic>
          <a
            href="mailto:bhanutejach9@gmail.com"
            className="btn btn--primary nav-cta"
            data-cursor="say hi"
            style={{ textDecoration: "none" }}
          >
            Get in touch
            <span style={{ display: "inline-block", marginLeft: 2 }}>→</span>
          </a>
        </Magnetic>

        <button
          type="button"
          className="nav-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span className={`nav-toggle-icon ${mobileOpen ? "is-open" : ""}`} aria-hidden="true" />
        </button>
      </div>

      <div
        id="mobile-nav-panel"
        className={`nav-mobile-panel ${mobileOpen ? "is-open" : ""}`}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            className={`nav-mobile-link ${active === item ? "is-active" : ""}`}
            onClick={() => navigate(item)}
          >
            {item}
          </button>
        ))}
        <a
          href="mailto:bhanutejach9@gmail.com"
          className="btn btn--primary"
          style={{ textDecoration: "none", marginTop: 8 }}
          onClick={() => setMobileOpen(false)}
        >
          Get in touch
          <span style={{ display: "inline-block", marginLeft: 2 }}>→</span>
        </a>
      </div>
    </nav>
  );
}
