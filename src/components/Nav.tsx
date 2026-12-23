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

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <nav className={`nav ${scrolled ? "is-scrolled" : ""} ${mobileOpen ? "is-open" : ""}`}>
      <div className="nav-inner">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            navigate("Top");
          }}
          data-cursor="home"
          className="nav-logo"
        >
          <i>b</i>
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
        </a>
      </div>
    </nav>
  );
}
