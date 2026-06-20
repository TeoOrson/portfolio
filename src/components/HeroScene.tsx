"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ─── Glow sprite texture (created once on GPU) ───────────────────────────────
function makeGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0.00, "rgba(255,255,255,1.0)");
  g.addColorStop(0.20, "rgba(255,255,255,0.85)");
  g.addColorStop(0.55, "rgba(255,255,255,0.18)");
  g.addColorStop(1.00, "rgba(255,255,255,0.00)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

// ─── Mouse parallax camera ────────────────────────────────────────────────────
function CameraRig() {
  const { camera, gl } = useThree();
  const mouse  = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    // Scroll — passive, never blocks page scroll
    const onWheel = (e: WheelEvent) => {
      if (window.scrollY > 80) return;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    gl.domElement.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      gl.domElement.removeEventListener("wheel", onWheel);
    };
  }, [gl.domElement]);

  useFrame((_, dt) => {
    const a = 1 - Math.exp(-dt * 2.2);
    smooth.current.x += (mouse.current.x - smooth.current.x) * a;
    smooth.current.y += (mouse.current.y - smooth.current.y) * a;
    camera.position.x = smooth.current.x * 1.8;
    camera.position.y = -smooth.current.y * 1.1;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Particle field — single draw call ───────────────────────────────────────
function ParticleField() {
  const posRef = useRef<THREE.BufferAttribute>(null);

  // Fewer particles on small screens
  const N = useMemo(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 1400 : 3200
  , []);

  const { positions, colors, velocities } = useMemo(() => {
    const positions  = new Float32Array(N * 3);
    const colors     = new Float32Array(N * 3);
    const velocities = new Float32Array(N * 3);

    for (let i = 0; i < N; i++) {
      // Spread particles in a wide volume
      positions[i*3]   = (Math.random() - 0.5) * 32;
      positions[i*3+1] = (Math.random() - 0.5) * 24;
      positions[i*3+2] = (Math.random() - 0.5) * 18;

      // 68% neon red · 24% gold · 8% near-white sparkle
      const t = Math.random();
      if (t < 0.68) {
        const b = 0.75 + Math.random() * 0.25;
        colors[i*3]   = b;
        colors[i*3+1] = Math.random() * 0.05;
        colors[i*3+2] = Math.random() * 0.03;
      } else if (t < 0.92) {
        colors[i*3]   = 1.0;
        colors[i*3+1] = 0.68 + Math.random() * 0.22;
        colors[i*3+2] = 0.00;
      } else {
        colors[i*3]   = 1.00;
        colors[i*3+1] = 0.85;
        colors[i*3+2] = 0.78;
      }

      // ~13% are fast-falling code streams, rest drift slowly
      const stream = Math.random() < 0.13;
      velocities[i*3]   = (Math.random() - 0.5) * 0.13;
      velocities[i*3+1] = stream
        ? -(0.9 + Math.random() * 2.8)
        : (Math.random() - 0.5) * 0.20;
      velocities[i*3+2] = (Math.random() - 0.5) * 0.06;
    }

    return { positions, colors, velocities };
  }, [N]);

  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.16,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    map: makeGlowTexture() ?? undefined,
  }), []);

  useFrame((_, dt) => {
    if (!posRef.current) return;
    const arr = posRef.current.array as Float32Array;
    for (let i = 0; i < N; i++) {
      arr[i*3]   += velocities[i*3]   * dt;
      arr[i*3+1] += velocities[i*3+1] * dt;
      arr[i*3+2] += velocities[i*3+2] * dt;
      // Wrap
      if (arr[i*3+1] < -12) arr[i*3+1] = 12;
      if (arr[i*3+1] >  12) arr[i*3+1] = -12;
      if (arr[i*3]   < -16) arr[i*3]   = 16;
      if (arr[i*3]   >  16) arr[i*3]   = -16;
    }
    posRef.current.needsUpdate = true;
  });

  return (
    <points material={material}>
      <bufferGeometry>
        <bufferAttribute ref={posRef} attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
    </points>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 14], fov: 65 }}
      gl={{
        antialias: false,        // saves ~15% GPU cost at imperceptible visual cost
        alpha: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, 1.5]}             // cap retina to 1.5× — prevents 4× overdraw on MacBook
      style={{ background: "transparent" }}
    >
      <CameraRig />
      <ParticleField />
    </Canvas>
  );
}
