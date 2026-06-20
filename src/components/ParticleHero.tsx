"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import * as THREE from "three";

interface BlobProps {
  position: [number, number, number];
  scale: number;
  distort: number;
  speed: number;
  color: string;
  emissive: string;
  opacity?: number;
  orbitRadius?: number;
  orbitSpeed?: number;
  orbitOffset?: number;
}

function Blob({
  position,
  scale,
  distort,
  speed,
  color,
  emissive,
  opacity = 0.75,
  orbitRadius = 0,
  orbitSpeed = 0,
  orbitOffset = 0,
}: BlobProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.11;
    ref.current.rotation.z += dt * 0.06;
    if (orbitRadius > 0) {
      const t = state.clock.elapsedTime * orbitSpeed + orbitOffset;
      ref.current.position.x = position[0] + Math.cos(t) * orbitRadius;
      ref.current.position.y = position[1] + Math.sin(t * 0.7) * orbitRadius * 0.5;
    }
  });

  return (
    <Sphere ref={ref} args={[1, 64, 64]} scale={scale} position={position}>
      <MeshDistortMaterial
        color={color}
        distort={distort}
        speed={speed}
        roughness={0.04}
        metalness={0.65}
        emissive={emissive}
        emissiveIntensity={0.75}
        transparent
        opacity={opacity}
      />
    </Sphere>
  );
}

function Particles({ count = 700 }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, offsets } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const offsets = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = -3 - Math.random() * 8;
      offsets[i] = Math.random() * Math.PI * 2;
    }
    return { positions, offsets };
  }, [count]);

  useEffect(() => {
    if (ref.current) {
      ref.current.geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions.slice(), 3)
      );
    }
  }, [positions]);

  useFrame((state) => {
    if (!ref.current) return;
    const attr = ref.current.geometry.attributes.position;
    if (!attr) return;
    const pos = attr.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += 0.003 + Math.sin(t * 0.5 + offsets[i]) * 0.001;
      if (pos[i * 3 + 1] > 7) pos[i * 3 + 1] = -7;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry />
      <pointsMaterial
        size={0.024}
        color="#c4b5fd"
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.28,
      0.045
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouse.y * 0.14,
      0.045
    );
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.08} />
      <pointLight position={[0,  0,  6]} intensity={22} color="#8b5cf6" />
      <pointLight position={[-9, 5,  3]} intensity={12} color="#f43f5e" />
      <pointLight position={[ 9,-5,  3]} intensity={12} color="#22d3ee" />
      <pointLight position={[ 0,-3,  7]} intensity={9}  color="#a855f7" />

      {/* Central hero blob */}
      <Blob position={[0, 0.3, -1]} scale={2.9} distort={0.58} speed={2.1} color="#3b0764" emissive="#7c3aed" opacity={0.78} />

      {/* Satellite blobs */}
      <Blob position={[ 4.5,-1.2,-3]} scale={1.6} distort={0.72} speed={3.2} color="#881337" emissive="#f43f5e" opacity={0.65} orbitRadius={0.55} orbitSpeed={0.38} orbitOffset={0} />
      <Blob position={[-4.5, 1.2,-3]} scale={1.3} distort={0.5}  speed={1.9} color="#1e3a5f" emissive="#22d3ee" opacity={0.6}  orbitRadius={0.45} orbitSpeed={0.32} orbitOffset={Math.PI} />
      <Blob position={[ 2.5, 3.0,-4]} scale={1.0} distort={0.8}  speed={4.0} color="#4a1d96" emissive="#a855f7" opacity={0.55} orbitRadius={0.35} orbitSpeed={0.55} orbitOffset={Math.PI / 2} />
      <Blob position={[-2.5,-2.8,-4]} scale={0.85} distort={0.65} speed={3.5} color="#7f1d1d" emissive="#fb923c" opacity={0.5}  orbitRadius={0.3}  orbitSpeed={0.48} orbitOffset={Math.PI * 1.5} />

      <Particles />
    </group>
  );
}

export default function ParticleHero() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
