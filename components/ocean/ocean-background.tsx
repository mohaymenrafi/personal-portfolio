"use client";

import { useEffect, useRef } from "react";
import { subscribeDepth } from "./depth-clock";

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// The water column: colour by depth, light rays and caustics near the
// surface, drifting marine snow everywhere, faint bioluminescence deep down.
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uDepth;

// Sine-free hash: stays random at large coordinates on every GPU.
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

vec3 water(float d) {
  vec3 c0 = vec3(0.059, 0.416, 0.510);  // surface #0f6a82
  vec3 c1 = vec3(0.031, 0.227, 0.322);  // sunlight
  vec3 c2 = vec3(0.016, 0.098, 0.165);  // twilight / midnight
  vec3 c3 = vec3(0.008, 0.043, 0.075);  // abyss
  if (d < 0.33) return mix(c0, c1, d / 0.33);
  if (d < 0.66) return mix(c1, c2, (d - 0.33) / 0.33);
  return mix(c2, c3, (d - 0.66) / 0.34);
}

float flakes(vec2 uv, float aspect, float scale, float speed, float drift, float density, float t) {
  vec2 sp = vec2(uv.x * aspect, uv.y) * scale;
  sp += vec2(sin(t * 0.07 + uv.y * 3.0) * 0.4 + t * drift, t * speed + uDepth * 24.0);
  vec2 id = floor(sp);
  vec2 f = fract(sp) - 0.5;
  float h = hash(id);
  vec2 off = vec2(hash(id + 3.1) - 0.5, hash(id + 7.7) - 0.5) * 0.7;
  float r = length(f - off);
  return smoothstep(0.075, 0.0, r) * step(density, h) * (0.5 + 0.5 * hash(id + 1.3));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  float t = uTime;

  // Lower on screen is a little deeper.
  float d = clamp(uDepth + (1.0 - uv.y) * 0.14, 0.0, 1.0);
  vec3 col = water(d);

  float light = pow(1.0 - uDepth, 2.2);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

  // Light rays slanting down from the surface.
  float x = p.x + (1.0 - uv.y) * 0.32;
  float wob = noise(vec2(x * 1.6, t * 0.08)) * 2.2;
  float rays = smoothstep(0.62, 1.0, sin(x * 6.0 + t * 0.22 + wob)) * 0.6
             + smoothstep(0.7, 1.0, sin(x * 11.0 - t * 0.15 + 1.7 + wob)) * 0.35;
  rays *= smoothstep(0.05, 1.0, uv.y);
  // Stronger at the sides, softer behind the centred text column.
  float side = mix(0.45, 1.0, smoothstep(0.18, 0.55, abs(p.x) / max(aspect * 0.5, 0.5)));
  col += vec3(0.55, 0.88, 0.92) * rays * 0.2 * side * light;

  // Caustic shimmer near the top of the screen.
  vec2 q = p * 3.2;
  float n1 = noise(q + vec2(t * 0.35, t * 0.22));
  float n2 = noise(q * 1.7 - vec2(t * 0.28, -t * 0.31));
  float cst = pow(1.0 - abs(n1 * 2.0 - 1.0), 12.0) + pow(1.0 - abs(n2 * 2.0 - 1.0), 12.0);
  col += vec3(0.6, 0.95, 1.0) * cst * 0.05 * light * smoothstep(0.35, 1.0, uv.y);

  // Marine snow: two layers for parallax.
  float snow = flakes(uv, aspect, 42.0, 0.18, 0.01, 0.86, t)
             + flakes(uv, aspect, 22.0, 0.30, -0.015, 0.9, t) * 1.3;
  col += vec3(0.72, 0.88, 0.92) * snow * (0.10 + 0.16 * (1.0 - light));

  // Bioluminescent sparks, only deep.
  vec2 bp = vec2(uv.x * aspect, uv.y) * 9.0 + vec2(t * 0.03, t * 0.05 + uDepth * 6.0);
  vec2 bid = floor(bp);
  vec2 bf = fract(bp) - 0.5;
  float bh = hash(bid + 11.0);
  vec2 boff = vec2(hash(bid + 2.0) - 0.5, hash(bid + 5.0) - 0.5) * 0.6;
  float pulse = 0.5 + 0.5 * sin(t * (0.6 + bh) + bh * 40.0);
  float spark = smoothstep(0.12, 0.0, length(bf - boff)) * step(0.9, bh) * pulse;
  col += vec3(0.49, 0.94, 0.91) * spark * 0.55 * smoothstep(0.55, 0.95, uDepth);

  // Soft vignette.
  // Soft vignette, lighter at the top so the surface stays lit.
  float vig = length((uv - vec2(0.5, 0.62)) * vec2(1.0, 1.2));
  col *= 1.0 - 0.28 * vig * mix(1.0, 0.45, smoothstep(0.55, 1.0, uv.y));

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function OceanBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return; // The CSS gradient on <html> stays as the fallback.

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uDepth = gl.getUniformLocation(prog, "uDepth");

    // Water is soft: render below device resolution and let CSS scale it.
    const SCALE = 0.5;
    function resize() {
      if (!canvas || !gl) return;
      const w = Math.max(1, Math.round(window.innerWidth * SCALE));
      const h = Math.max(1, Math.round(window.innerHeight * SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    }
    resize();
    window.addEventListener("resize", resize);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastDepth = -1;

    const unsubscribe = subscribeDepth((s) => {
      if (document.hidden) return;
      // Reduced motion: a still frame that only changes with depth.
      if (reduce.matches) {
        if (Math.abs(s.depth - lastDepth) < 0.002) return;
        gl.uniform1f(uTime, 12.0);
      } else {
        gl.uniform1f(uTime, s.time % 3600);
      }
      lastDepth = s.depth;
      gl.uniform1f(uDepth, s.depth);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    });

    return () => {
      unsubscribe();
      window.removeEventListener("resize", resize);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-[1200ms] data-[ready=true]:opacity-100"
    />
  );
}
