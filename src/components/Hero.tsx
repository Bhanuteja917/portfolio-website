"use client";

import { useRef, type CSSProperties } from "react";
import { Magnetic, useScrollVar } from "@/components/Cursor";
import { Obj, type ObjName } from "@/components/Objects";
import { RESUME_URL } from "@/lib/constants";

const SUBHEAD =
  "Software Engineer at UBS working across .NET, React and Azure, with a focus on backend services, cloud platforms and data-driven enterprise applications.";

// x/y/w are % of the card; depth is how far the object drifts as you scroll.
const FLOATS: { name: ObjName; x: number; y: number; w: number; depth: number; turn: number }[] = [
  { name: "cloud", x: 6, y: 19, w: 20, depth: -60, turn: -6 },
  { name: "database", x: 27, y: 33, w: 9, depth: -150, turn: 8 },
  { name: "terminal", x: 62, y: 27, w: 13, depth: -120, turn: 4 },
  { name: "cursor", x: 82, y: 12, w: 11, depth: -40, turn: 10 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, 0, 0);

  return (
    <section id="top" ref={ref} className="hero">
      <div className="container">
        <div className="hero-card">
          <div className="hero-art" aria-hidden="true">
            <Obj name="braces" className="hero-braces" priority />
            {FLOATS.map((f) => (
              <Obj
                key={f.name}
                name={f.name}
                priority
                className={`hero-float hero-float--${f.name}`}
                style={
                  {
                    left: `${f.x}%`,
                    top: `${f.y}%`,
                    width: `${f.w}%`,
                    "--depth": `${f.depth}px`,
                    "--turn": `${f.turn}deg`,
                  } as CSSProperties
                }
              />
            ))}
            <div className="ribs hero-ribs" />
          </div>

          <div className="hero-copy">
            <h1 className="display-xxl duo">
              <b>Software engineer</b>
              <span>building cloud platforms</span>
            </h1>
            <p className="body-lg">{SUBHEAD}</p>
            <div className="row">
              <Magnetic>
                <a href="#work" className="btn btn--big btn--white" data-cursor="view work">
                  View work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--big btn--glass"
                  data-cursor="résumé"
                >
                  Download résumé
                </a>
              </Magnetic>
            </div>
          </div>
          <div className="hero-status">
            <span className="dot" />
            Pune · Open to Backend / Full-Stack Engineering roles
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Statement — words darken as you scroll through them
   ============================================================ */
const STATEMENT: (string | { obj: ObjName })[] = [
  ..."I think good software is mostly about taste and patience —".split(" "),
  { obj: "cursor" },
  ..."caring enough to chase the 30% perf win".split(" "),
  { obj: "terminal" },
  ..."then caring enough to make the loading state feel right.".split(" "),
];

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  useScrollVar(ref, 0.8, 0.55);

  return (
    <section className="container statement">
      <p ref={ref} style={{ "--n": STATEMENT.length } as CSSProperties}>
        {STATEMENT.map((w, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>
            {typeof w === "string" ? w : <Obj name={w.obj} />}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
