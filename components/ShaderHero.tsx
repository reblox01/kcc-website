"use client";

import { useEffect, useRef } from "react";

/**
 * Custom WebGL fragment shader hero.
 * Taegeuk-inspired flowing fields: dancheong red and deep blue
 * moving through ink, with a gold seam where they meet.
 * Performant: DPR capped, pauses offscreen, static frame on reduced motion.
 */
export default function ShaderHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const vert = `
      attribute vec2 p;
      void main(){ gl_Position = vec4(p, 0.0, 1.0); }
    `;
    const frag = `
      precision highp float;
      uniform vec2 uRes;
      uniform float uTime;
      uniform vec2 uMouse;

      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){
        vec2 i = floor(p); vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), u.x),
                   mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
      }
      float fbm(vec2 p){
        float v = 0.0; float a = 0.55;
        for(int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + vec2(11.3, 7.7); a *= 0.5; }
        return v;
      }

      void main(){
        vec2 uv = gl_FragCoord.xy / uRes;
        vec2 p = uv;
        p.x *= uRes.x / uRes.y;
        float t = uTime * 0.055;

        vec2 m = uMouse;
        m.x *= uRes.x / uRes.y;
        float md = distance(p, m);

        // Domain warp: two currents curling around each other, taegeuk logic
        vec2 q = vec2(fbm(p * 1.6 + vec2(0.0, t)),
                      fbm(p * 1.6 + vec2(5.2, -t)));
        vec2 r = vec2(fbm(p * 1.6 + 2.4 * q + vec2(1.7, 9.2) + 0.35 * t),
                      fbm(p * 1.6 + 2.4 * q + vec2(8.3, 2.8) - 0.28 * t));
        float f = fbm(p * 1.6 + 2.6 * r);
        f += 0.16 * exp(-md * 2.6);

        vec3 ink   = vec3(0.055, 0.047, 0.075);
        vec3 red   = vec3(0.78, 0.24, 0.18);
        vec3 blue  = vec3(0.11, 0.31, 0.54);
        vec3 gold  = vec3(0.79, 0.64, 0.15);
        vec3 paper = vec3(0.95, 0.93, 0.87);

        vec3 col = ink;
        col = mix(col, blue, smoothstep(0.34, 0.78, f) * 0.8);
        col = mix(col, red, smoothstep(0.66, 1.02, f + 0.14 * q.x) * 0.88);
        // gold seam where the two currents meet
        float seam = smoothstep(0.035, 0.0, abs(f - 0.68)) ;
        col = mix(col, gold, seam * 0.55);
        // soft paper light top right
        float glow = smoothstep(1.15, 0.0, distance(uv, vec2(0.86, 0.92)));
        col = mix(col, paper, glow * 0.10);
        // vignette
        float vig = smoothstep(1.25, 0.35, distance(uv, vec2(0.5, 0.46)));
        col *= mix(0.62, 1.0, vig);
        // grain
        col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.035;

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function shader(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      return s;
    }
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.72, y: 0.68, tx: 0.72, ty: 0.68 };
    let raf = 0;
    let visible = true;
    const start = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas!.clientWidth;
      const h = canvas!.clientHeight;
      canvas!.width = Math.max(2, Math.floor(w * dpr * 0.75));
      canvas!.height = Math.max(2, Math.floor(h * dpr * 0.75));
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
    }
    function draw(now: number) {
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      gl!.uniform2f(uRes, canvas!.width, canvas!.height);
      gl!.uniform1f(uTime, reduced ? 14.0 : (now - start) / 1000);
      gl!.uniform2f(uMouse, mouse.x, mouse.y);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    }
    function onPointer(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
    }

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        const was = visible;
        visible = entries[0].isIntersecting;
        if (visible && !was && !reduced) raf = requestAnimationFrame(draw);
        if (!visible) cancelAnimationFrame(raf);
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
