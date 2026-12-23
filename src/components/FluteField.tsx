"use client";

import { useEffect, useRef } from "react";

/* ============================================================
   FluteField — blurred colour seen through vertical glass ribs.

   One fixed canvas behind the page. Its colours drift with scroll, and
   it turns dark wherever a [data-field="violet" | "ink"] section is on
   screen, so white text there always sits on a dark ground. Without
   WebGL, those sections fall back to plain CSS gradients (globals.css).
   ============================================================ */
const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 u_res;      // css px
uniform float u_dpr;
uniform float u_page;    // scroll position, in viewports
uniform float u_time;
uniform vec2 u_violet;   // top and bottom of the violet section, css px
uniform float u_ink;     // top of the footer, css px

float blob(vec2 p, vec2 c, float r){ vec2 d=(p-c)/r; return exp(-dot(d,d)); }

vec3 light(vec2 p, float s, float a){
  vec3 c=vec3(.945,.925,.975);
  c=mix(c,vec3(.72,.62,1.),  .85*blob(p,vec2(.15+.25*sin(s*.7),.25+.3*cos(s*.9)),.52));
  c=mix(c,vec3(1.,.70,.52),  .85*blob(p,vec2(a-.2-.35*sin(s*.55+1.),.8+.25*sin(s*.8)),.55));
  c=mix(c,vec3(1.,.66,.82),  .80*blob(p,vec2(a*.5+.45*cos(s*.6+2.),.1+.35*sin(s*.5+4.)),.45));
  c=mix(c,vec3(.62,.93,.87), .42*blob(p,vec2(a*.75+.4*sin(s*.8+3.),.55+.4*cos(s*.45)),.40));
  return c;
}
vec3 violet(vec2 p, float s, float a){
  vec3 c=vec3(.26,.10,.80);
  c=mix(c,vec3(.42,.20,.98),.9*blob(p,vec2(.2+.3*sin(s),.3),.6));
  c=mix(c,vec3(.12,.03,.46),.9*blob(p,vec2(a*.8,.8+.2*cos(s)),.6));
  c=mix(c,vec3(.50,.06,.55),.6*blob(p,vec2(a*.55,.95),.4));
  return c;
}
vec3 ink(vec2 p, float s, float a){
  vec3 c=vec3(.055,.043,.08);
  c=mix(c,vec3(.24,.17,.42),.7*blob(p,vec2(.12,.2+.1*sin(s)),.38));
  c=mix(c,vec3(.17,.13,.30),.6*blob(p,vec2(a*.95,.75),.4));
  return c;
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,u_res.y*u_dpr-gl_FragCoord.y)/u_dpr;
  float w=clamp(u_res.x/56.,16.,30.);
  float f=fract(px.x/w);
  // each rib is a small lens: it shows a wider slice of what is behind it
  float lens=(f-.5)*w*3.4;
  vec2 p=vec2(px.x+lens,px.y+(f-.5)*10.)/u_res.y;
  float a=u_res.x/u_res.y, s=u_page*.8+u_time*.05;
  vec3 c=light(p,s,a);
  float soft=u_res.y*.38;
  float v=smoothstep(u_violet.x,u_violet.x+soft,px.y+lens*.4)*(1.-smoothstep(u_violet.y-soft,u_violet.y,px.y+lens*.4));
  c=mix(c,violet(p,s,a),v);
  float k=smoothstep(u_ink-soft*.9,u_ink+20.,px.y+lens*.5);
  c=mix(c,ink(p,s,a),k);
  float dark=max(v,k);
  float edge=smoothstep(.07,.0,f), shade=smoothstep(.55,1.,f);
  c+=edge*mix(.10,.07,dark);
  c-=shade*mix(.030,.045,dark);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/170.;
  gl_FragColor=vec4(c,1.);
}`;

export function FluteField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = {
      res: u("u_res"),
      dpr: u("u_dpr"),
      page: u("u_page"),
      time: u("u_time"),
      violet: u("u_violet"),
      ink: u("u_ink"),
    };

    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const violet = document.querySelector('[data-field="violet"]');
    const ink = document.querySelector('[data-field="ink"]');
    let raf = 0;
    let last = 0;
    let dirty = true;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      // The drift is slow, so 30fps is plenty; scrolling always redraws at once.
      if (!dirty && (still.matches || now - last < 33)) return;
      dirty = false;
      last = now;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
        gl.viewport(0, 0, bw, bh);
      }
      const v = violet?.getBoundingClientRect();
      const k = ink?.getBoundingClientRect();
      gl.uniform2f(U.res, w, h);
      gl.uniform1f(U.dpr, dpr);
      gl.uniform1f(U.page, window.scrollY / h);
      gl.uniform1f(U.time, still.matches ? 0 : now / 1000);
      gl.uniform2f(U.violet, v?.top ?? 1e5, v?.bottom ?? 2e5);
      gl.uniform1f(U.ink, k?.top ?? 1e5);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      root.classList.add("has-flutes");
    };
    const mark = () => {
      dirty = true;
    };
    const lost = () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-flutes");
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      lost();
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return <canvas ref={ref} className="flute-field" aria-hidden="true" />;
}
