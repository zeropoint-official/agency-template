"use client";

import { useEffect, useRef, useState } from "react";

/**
 * HeroCanvas — a small multi-layer WebGL compositor that recreates the Unicorn
 * Studio "NOMA" hero natively (no Unicorn runtime, no watermark). Three layers,
 * each with its own cursor-reactive effect, composited in one fragment shader:
 *
 *   base  — static backdrop gradient
 *   text  — the "WEB MOTION LIBRARY" wordmark: bulge/pinch + (subtle) radial blur
 *   head  — the character cutout: Shatter + chromatic aberration
 *
 * The Shatter is a quantized fractal-noise (fbm) domain-warp displacement,
 * masked to a region around `shPos` and dragged by the cursor — the same class
 * of effect Unicorn's "Shatter" exposes (Scale/Amount/Angle/Octaves/Skew/
 * Smoothing/Mix-radius/Speed/Track-mouse map onto the props below).
 */

type HeroCanvasProps = {
  base: string;
  text: string;
  head: string;
  className?: string;
  stageW?: number;
  stageH?: number;
  textRect?: [number, number, number, number];
  // text layer
  bulge?: number;
  bulgeRadius?: number;
  blur?: number;
  // head layer
  chroma?: number;
  /** Shatter — maps to Unicorn's Shatter dials */
  shPos?: [number, number]; // Position (UV, y-up)
  shScale?: number; // Scale (noise frequency)
  shAmount?: number; // Amount (displacement, UV)
  shAngle?: number; // Angle (radians)
  shSkew?: number; // Skew
  shSmooth?: number; // Smoothing (0 = hard shards)
  shMaskR?: number; // Mix radius (region size, UV)
  shSpeed?: number; // Speed (animation)
  shTrack?: number; // Track mouse (how far the region follows the cursor)
};

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uBase, uText, uHead;
uniform vec2 uRes, uStage;
uniform vec4 uTextRect;
uniform vec2 uMouse;
uniform float uVel, uTime;
uniform float uBulge, uBulgeRadius, uBlur;
uniform float uChroma;
uniform vec2 uShPos;
uniform float uShScale, uShAmount, uShAngle, uShSkew, uShSmooth, uShMaskR, uShSpeed, uShTrack;

vec2 coverUv(vec2 uv) {
  float rS = uRes.x / uRes.y;
  float rI = uStage.x / uStage.y;
  vec2 s = (rS > rI) ? vec2(1.0, rI / rS) : vec2(rS / rI, 1.0);
  return (uv - 0.5) * s + 0.5;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}

void main() {
  vec2 st = coverUv(vUv);
  vec2 m = coverUv(uMouse);

  // ---- base: opaque backdrop ----
  vec3 col = texture2D(uBase, st).rgb;

  // ---- text: bulge/pinch + subtle radial blur ----
  {
    vec2 toM = st - m;
    float d = length(toM);
    float fall = smoothstep(uBulgeRadius, 0.0, d);
    vec2 duv = st - toM * (uBulge * fall);
    vec2 dir = toM / (d + 1e-4);
    float blur = uBlur * fall * (0.4 + uVel);
    vec4 acc = vec4(0.0);
    const int TS = 5;
    for (int i = 0; i < TS; i++) {
      float t = float(i) / float(TS - 1) - 0.5;
      vec2 suv = duv + dir * t * blur;
      vec2 tuv = (suv - uTextRect.xy) / uTextRect.zw;
      if (tuv.x >= 0.0 && tuv.x <= 1.0 && tuv.y >= 0.0 && tuv.y <= 1.0) {
        acc += texture2D(uText, tuv);
      }
    }
    acc /= float(TS);
    col = mix(col, acc.rgb, acc.a);
  }

  // ---- head: Shatter (quantized fbm domain-warp) + chromatic aberration ----
  {
    // effect region: centered at Position, dragged by the cursor (Track mouse)
    vec2 center = uShPos + (m - vec2(0.5)) * uShTrack;
    float mask = clamp(1.0 - distance(st, center) / uShMaskR, 0.0, 1.0); // linear (Mix radius)

    // domain: rotate by Angle, skew, scale; drift over time (Speed)
    float a = uShAngle;
    mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
    vec2 dp = R * (st * uShScale);
    dp.x += dp.y * uShSkew;
    dp += uTime * uShSpeed;

    // two fbm channels -> 2D displacement, QUANTIZED (Smoothing 0 = hard shards)
    float steps = mix(4.0, 48.0, uShSmooth);
    float nx = fbm(dp);
    float ny = fbm(dp + 51.3);
    vec2 nq = floor(vec2(nx, ny) * steps) / steps - 0.5;
    vec2 disp = R * (nq * 2.0 * uShAmount * mask);
    vec2 shv = st + disp;

    // chromatic aberration, stronger inside the shatter region
    vec2 caDir = st - m;
    float ca = uChroma * (0.4 + mask * 1.4);
    float r = texture2D(uHead, shv + caDir * ca).r;
    float g = texture2D(uHead, shv).g;
    float b = texture2D(uHead, shv - caDir * ca).b;
    float al = texture2D(uHead, shv).a;
    col = mix(col, vec3(r, g, b), al);
  }

  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(sh));
    return null;
  }
  return sh;
}

function makeTexture(gl: WebGLRenderingContext) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
  return tex;
}

export default function HeroCanvas({
  base,
  text,
  head,
  className = "",
  stageW = 1672,
  stageH = 941,
  textRect = [0, 0.1126, 1, 0.7758],
  bulge = 0.18,
  bulgeRadius = 0.42,
  blur = 0.025,
  chroma = 0.006,
  // Shatter defaults mapped from the Unicorn values (Position 61.7/66.8, Scale ~47.8,
  // Amount 73, Angle 258°, Skew 5, Smoothing 0, Mix radius 19, Speed 18, Track 40)
  shPos = [0.617, 0.332],
  shScale = 5.0,
  shAmount = 0.09,
  shAngle = (258 * Math.PI) / 180,
  shSkew = 0.05,
  shSmooth = 0.0,
  shMaskR = 0.5,
  shSpeed = 0.15,
  shTrack = 0.12,
}: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) {
      setFailed(true);
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      setFailed(true);
      return;
    }
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    gl.useProgram(prog);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uMouse = U("uMouse"), uVel = U("uVel"), uTime = U("uTime");
    const uBulge = U("uBulge"), uBlur = U("uBlur"), uChroma = U("uChroma"), uShAmount = U("uShAmount");

    // static uniforms
    gl.uniform2f(U("uStage"), stageW, stageH);
    gl.uniform4f(U("uTextRect"), textRect[0], textRect[1], textRect[2], textRect[3]);
    gl.uniform1f(U("uBulgeRadius"), bulgeRadius);
    gl.uniform2f(U("uShPos"), shPos[0], shPos[1]);
    gl.uniform1f(U("uShScale"), shScale);
    gl.uniform1f(U("uShAngle"), shAngle);
    gl.uniform1f(U("uShSkew"), shSkew);
    gl.uniform1f(U("uShSmooth"), shSmooth);
    gl.uniform1f(U("uShMaskR"), shMaskR);
    gl.uniform1f(U("uShSpeed"), shSpeed);
    gl.uniform1f(U("uShTrack"), shTrack);
    gl.uniform1i(U("uBase"), 0);
    gl.uniform1i(U("uText"), 1);
    gl.uniform1i(U("uHead"), 2);

    const texs = [makeTexture(gl), makeTexture(gl), makeTexture(gl)];
    const load = (src: string, unit: number) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texs[unit]);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      };
      img.onerror = () => setFailed(true);
      img.src = src;
    };
    load(base, 0);
    load(text, 1);
    load(head, 2);

    let cw = 0, ch = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.round(canvas.clientWidth * dpr);
      ch = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        gl.viewport(0, 0, cw, ch);
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const targ = { x: 0.5, y: 0.5 };
    const cur = { x: 0.5, y: 0.5 };
    let vel = 0;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      targ.x = (e.clientX - r.left) / r.width;
      targ.y = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let running = true;
    const t0 = performance.now();
    const render = () => {
      if (!running) return;
      const ease = reduce ? 1 : 0.1; // Momentum — how heavily the region trails the cursor
      const dx = (targ.x - cur.x) * ease;
      const dy = (targ.y - cur.y) * ease;
      cur.x += dx;
      cur.y += dy;
      vel += (Math.hypot(dx, dy) * 14 - vel) * 0.2;

      gl.uniform2f(uRes, cw, ch);
      gl.uniform2f(uMouse, cur.x, cur.y);
      gl.uniform1f(uVel, reduce ? 0 : Math.min(vel, 1));
      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.uniform1f(uBulge, reduce ? 0 : bulge);
      gl.uniform1f(uBlur, reduce ? 0 : blur);
      gl.uniform1f(uChroma, reduce ? 0 : chroma);
      gl.uniform1f(uShAmount, reduce ? 0 : shAmount);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };
    render();

    const onVis = () => {
      running = !document.hidden;
      if (running) render();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      texs.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(quad);
      gl.deleteProgram(prog);
    };
  }, [
    base, text, head, stageW, stageH, textRect, bulge, bulgeRadius, blur, chroma,
    shPos, shScale, shAmount, shAngle, shSkew, shSmooth, shMaskR, shSpeed, shTrack,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`h-full w-full ${className}`}
      style={{
        backgroundImage: `url(${base})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: failed ? 0 : 1,
      }}
    />
  );
}
