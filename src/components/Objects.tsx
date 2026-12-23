"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

/* ============================================================
   Obj — the glossy 3D objects (pre-rendered, transparent webp)
   ============================================================ */
const SIZES = {
  braces: [618, 786],
  cloud: [736, 522],
  database: [525, 593],
  terminal: [593, 538],
  cursor: [440, 561],
} as const;

export type ObjName = keyof typeof SIZES;

interface ObjProps {
  name: ObjName;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
}

export function Obj({ name, className = "", style, priority }: ObjProps) {
  const [w, h] = SIZES[name];
  return (
    <Image
      src={`/assets/objects/${name}.webp`}
      width={w}
      height={h}
      alt=""
      unoptimized
      draggable={false}
      loading={priority ? "eager" : "lazy"}
      className={`obj ${className}`}
      style={style}
    />
  );
}
