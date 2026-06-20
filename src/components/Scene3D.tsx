"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const SHAPES = [
  { pos: [-3.8, 1.4, -1.5], color: "#8B5CF6", type: "icosahedron", scale: 1.0, speed: 1.1, wire: true },
  { pos: [4.0, -1.0, -2.5], color: "#F43F5E", type: "torus",        scale: 0.8, speed: 0.9, wire: false },
  { pos: [-2.8, -2.2, -0.8], color: "#22D3EE", type: "octahedron",  scale: 0.9, speed: 1.6, wire: false },
  { pos: [3.4, 2.0, -2.0],  color: "#FBBF24", type: "icosahedron",  scale: 0.7, speed: 1.0, wire: true },
  { pos: [0.6, -3.0, -2.5], color: "#8B5CF6", type: "torus",        scale: 0.6, speed: 1.9, wire: false },
  { pos: [-5.0, -0.3, -3.0], color: "#F43F5E", type: "octahedron",  scale: 1.2, speed: 0.7, wire: true },
  { pos: [5.0, 0.5, -3.5],  color: "#22D3EE", type: "icosahedron",  scale: 1.4, speed: 0.8, wire: false },
  { pos: [-1.5, 3.0, -2.0], color: "#FBBF24", type: "octahedron",   scale: 0.65, speed: 1.3, wire: true },
];

type ShapeProps = (typeof SHAPES)[number];

function Shape({ pos, color, type, scale, wire }: ShapeProps) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((_, dt) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += dt * 0.18;
    mesh.current.rotation.y += dt * 0.22;
  });

  return (
    <mesh ref={mesh} position={pos as [number, number, number]} scale={scale}>
      {type === "icosahedron" && <icosahedronGeometry args={[1, 1]} />}
      {type === "torus" && <torusGeometry args={[1, 0.32, 10, 28]} />}
      {type === "octahedron" && <octahedronGeometry args={[1, 0]} />}
      <meshStandardMaterial
        color={color}
        wireframe={wire}
        metalness={0.4}
        roughness={0.35}
        transparent
        opacity={wire ? 0.55 : 0.9}
      />
    </mesh>
  );
}

function SceneContent() {
  const group = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouse.x * 0.35,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -mouse.y * 0.2,
      0.04
    );
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.5} />
      <pointLight position={[6, 6, 6]} intensity={3} color="#8B5CF6" />
      <pointLight position={[-6, -6, 4]} intensity={2} color="#F43F5E" />
      <pointLight position={[0, 6, -4]} intensity={1.5} color="#22D3EE" />

      {SHAPES.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={0.35} floatIntensity={0.9}>
          <Shape {...s} />
        </Float>
      ))}
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 52 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <SceneContent />
    </Canvas>
  );
}
