"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import * as THREE from "three";

/**
 * BrandWorld — the hero's Three.js stage.
 *
 * A cloud of scattered particles that assembles into a glowing purple→cyan
 * "brand world" (a fibonacci sphere wrapped around a faint wireframe globe).
 * The parent drives `setProgress(0–1)` from its scroll timeline, so the world
 * literally gets *built* as you scroll — VIVIA's pitch, made physical.
 *
 * Mobile-first: particle count and pixel ratio drop on small screens, the
 * render loop pauses when off-screen, and reduced-motion gets the finished
 * world with no drift.
 */

export type BrandWorldHandle = {
  setProgress: (p: number) => void;
};

const VERT = /* glsl */ `
  attribute vec3 aScatter;
  attribute vec3 aTarget;
  attribute float aRand;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  varying float vMix;
  varying float vRand;

  void main() {
    // Per-particle stagger: some particles snap into place early, others late.
    float p = smoothstep(aRand * 0.4, aRand * 0.4 + 0.6, uProgress);
    p = p * p * (3.0 - 2.0 * p);

    vec3 pos = mix(aScatter, aTarget, p);

    // Idle drift — big and loose while scattered, a tight shimmer once placed.
    float amp = mix(0.9, 0.045, p);
    pos += amp * vec3(
      sin(uTime * 0.55 + aRand * 17.0),
      cos(uTime * 0.45 + aRand * 23.0),
      sin(uTime * 0.65 + aRand * 29.0)
    );

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aRand) * (13.0 / -mv.z);

    vMix = p;
    vRand = aRand;
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  uniform vec3 uColorA; /* violet */
  uniform vec3 uColorB; /* cyan   */
  varying float vMix;
  varying float vRand;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.08, d);
    vec3 col = mix(uColorA, uColorB, vRand);
    col *= 0.75 + 0.55 * vMix;
    gl_FragColor = vec4(col, alpha * (0.3 + 0.7 * vMix));
  }
`;

/** Even sphere coverage via the golden-angle spiral. */
function fibonacciSphere(count: number, radius: number, out: Float32Array) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    out[i * 3] = Math.cos(theta) * r * radius;
    out[i * 3 + 1] = y * radius;
    out[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
}

const BrandWorld = forwardRef<BrandWorldHandle, { className?: string }>(
  function BrandWorld({ className = "" }, ref) {
    const mountRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef(0);

    useImperativeHandle(ref, () => ({
      setProgress: (p: number) => {
        progressRef.current = Math.min(1, Math.max(0, p));
      },
    }));

    useEffect(() => {
      const mount = mountRef.current;
      if (!mount) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const finePointer = window.matchMedia("(pointer: fine)").matches;

      if (reduced) progressRef.current = 1; // present the finished world

      /* ── Renderer / scene / camera ── */
      const renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
      );
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        50,
        mount.clientWidth / mount.clientHeight,
        0.1,
        60
      );
      camera.position.z = 11;

      const group = new THREE.Group();
      scene.add(group);

      /* ── Particles: scattered cloud → fibonacci sphere ── */
      const COUNT = isMobile ? 2600 : 6000;
      const RADIUS = 3.1;

      const scatter = new Float32Array(COUNT * 3);
      const target = new Float32Array(COUNT * 3);
      const rand = new Float32Array(COUNT);

      fibonacciSphere(COUNT, RADIUS, target);
      for (let i = 0; i < COUNT; i++) {
        // Scatter inside a wide shell so the opening frame feels like debris.
        const r = 6 + Math.random() * 9;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        scatter[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        scatter[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
        scatter[i * 3 + 2] = r * Math.cos(phi) - 2;
        rand[i] = Math.random();
      }

      const geo = new THREE.BufferGeometry();
      // `position` is required by three even though the shader derives its own.
      geo.setAttribute("position", new THREE.BufferAttribute(target, 3));
      geo.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
      geo.setAttribute("aTarget", new THREE.BufferAttribute(target, 3));
      geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));

      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uProgress: { value: progressRef.current },
          uTime: { value: 0 },
          uSize: { value: isMobile ? 26 : 30 },
          uColorA: { value: new THREE.Color("#8b5cf6") },
          uColorB: { value: new THREE.Color("#22d3ee") },
        },
      });

      const points = new THREE.Points(geo, mat);
      group.add(points);

      /* ── Faint wireframe globe that emerges as the world completes ── */
      const wireGeo = new THREE.IcosahedronGeometry(RADIUS * 0.94, 2);
      const wire = new THREE.LineSegments(
        new THREE.WireframeGeometry(wireGeo),
        new THREE.LineBasicMaterial({
          color: new THREE.Color("#8b5cf6"),
          transparent: true,
          opacity: 0,
        })
      );
      group.add(wire);

      /* ── Pointer parallax (desktop only) ── */
      const pointer = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      if (finePointer) window.addEventListener("pointermove", onPointer);

      /* ── Render loop — paused while the hero is off-screen ── */
      let raf = 0;
      let visible = true;
      const clock = new THREE.Clock();

      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;

        const t = clock.getElapsedTime();
        const p = progressRef.current;

        mat.uniforms.uTime.value = t;
        mat.uniforms.uProgress.value = p;

        // The globe surfaces only near completion.
        wire.material.opacity = Math.max(0, p - 0.55) * 0.4;

        // Slow ambient spin + a scroll-driven quarter turn.
        group.rotation.y = (reduced ? 0 : t * 0.06) + p * 1.4;
        group.rotation.x = -0.12 + p * 0.1;

        // Camera pushes in as the world assembles.
        const targetZ = 11 - p * 3.2;
        camera.position.z += (targetZ - camera.position.z) * 0.08;
        camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.04;
        camera.position.y += (-pointer.y * 0.5 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };
      tick();

      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
        },
        { rootMargin: "20%" }
      );
      io.observe(mount);

      const onResize = () => {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("resize", onResize);
        if (finePointer) window.removeEventListener("pointermove", onPointer);
        geo.dispose();
        mat.dispose();
        wireGeo.dispose();
        wire.geometry.dispose();
        wire.material.dispose();
        renderer.dispose();
        mount.removeChild(renderer.domElement);
      };
    }, []);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none absolute inset-0 ${className}`}
        aria-hidden="true"
      />
    );
  }
);

export default BrandWorld;
