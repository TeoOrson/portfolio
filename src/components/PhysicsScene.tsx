"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { Physics, RigidBody, CuboidCollider, type RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";

const SHAPES = [
  { id: 0, pos: [-2.5, 1.2, 0] as [number, number, number], color: "#8B5CF6", geo: "icosahedron", scale: 0.9 },
  { id: 1, pos: [2.8, 0.8, 0] as [number, number, number], color: "#F43F5E", geo: "torus", scale: 0.85 },
  { id: 2, pos: [-1.5, -1.8, 0] as [number, number, number], color: "#22D3EE", geo: "octahedron", scale: 1.05 },
  { id: 3, pos: [2.2, -1.5, 0] as [number, number, number], color: "#FBBF24", geo: "icosahedron", scale: 0.75 },
  { id: 4, pos: [0.2, 2.4, 0] as [number, number, number], color: "#8B5CF6", geo: "octahedron", scale: 0.65 },
  { id: 5, pos: [-3.2, -0.2, 0] as [number, number, number], color: "#F43F5E", geo: "torus", scale: 0.7 },
  { id: 6, pos: [0.1, -2.8, 0] as [number, number, number], color: "#22D3EE", geo: "icosahedron", scale: 1.15 },
];

type ShapeProps = (typeof SHAPES)[number] & { onDragChange: (id: number, active: boolean) => void };

function DragShape({ id, pos, color, geo, scale, onDragChange }: ShapeProps) {
  const bodyRef = useRef<RapierRigidBody>(null);
  const [hovered, setHovered] = useState(false);
  const dragging = useRef(false);
  const dragPlane = useRef(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0));
  const dragTarget = useRef(new THREE.Vector3());
  const { camera, raycaster, gl } = useThree();

  // Kick each shape with a tiny random drift on mount
  useEffect(() => {
    const t = setTimeout(() => {
      bodyRef.current?.applyImpulse(
        { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: 0 },
        true
      );
      bodyRef.current?.applyTorqueImpulse(
        { x: (Math.random() - 0.5) * 3, y: (Math.random() - 0.5) * 3, z: (Math.random() - 0.5) * 3 },
        true
      );
    }, 150 + id * 60);
    return () => clearTimeout(t);
  }, [id]);

  useFrame(({ pointer }) => {
    if (!dragging.current || !bodyRef.current) return;
    raycaster.setFromCamera(pointer, camera);
    raycaster.ray.intersectPlane(dragPlane.current, dragTarget.current);
    const c = bodyRef.current.translation();
    bodyRef.current.setLinvel(
      {
        x: (dragTarget.current.x - c.x) * 20,
        y: (dragTarget.current.y - c.y) * 20,
        z: 0,
      },
      true
    );
  });

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    gl.domElement.setPointerCapture(e.pointerId);
    dragging.current = true;
    onDragChange(id, true);
    if (bodyRef.current) {
      bodyRef.current.setLinearDamping(0);
      bodyRef.current.setAngularDamping(8);
      const p = bodyRef.current.translation();
      dragPlane.current.constant = -p.z;
    }
  };

  const onPointerUp = (e: ThreeEvent<PointerEvent>) => {
    try { gl.domElement.releasePointerCapture(e.pointerId); } catch { /* noop */ }
    dragging.current = false;
    onDragChange(id, false);
    bodyRef.current?.setLinearDamping(0.5);
    bodyRef.current?.setAngularDamping(0.4);
  };

  const onPointerOver = () => setHovered(true);
  const onPointerOut = () => { if (!dragging.current) setHovered(false); };

  const emissiveIntensity = hovered ? 0.55 : 0.12;
  const opacity = geo === "icosahedron" ? (hovered ? 0.75 : 0.55) : (hovered ? 1 : 0.88);

  return (
    <RigidBody
      ref={bodyRef}
      position={pos}
      linearDamping={0.5}
      angularDamping={0.4}
      gravityScale={0}
      restitution={0.65}
      friction={0}
      colliders="hull"
    >
      <mesh
        scale={scale}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        {geo === "icosahedron" && <icosahedronGeometry args={[1, 1]} />}
        {geo === "torus" && <torusGeometry args={[1, 0.32, 10, 28]} />}
        {geo === "octahedron" && <octahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial
          color={color}
          wireframe={geo === "icosahedron"}
          metalness={0.55}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          transparent
          opacity={opacity}
        />
      </mesh>
    </RigidBody>
  );
}

function BoundaryWalls() {
  return (
    <>
      <CuboidCollider position={[-7, 0, 0]} args={[0.5, 9, 4]} />
      <CuboidCollider position={[7, 0, 0]} args={[0.5, 9, 4]} />
      <CuboidCollider position={[0, 5.5, 0]} args={[14, 0.5, 4]} />
      <CuboidCollider position={[0, -5.5, 0]} args={[14, 0.5, 4]} />
    </>
  );
}

interface SceneProps {
  anyDragging: boolean;
  onDragChange: (id: number, active: boolean) => void;
}

function Scene({ anyDragging, onDragChange }: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[6, 6, 5]} intensity={4} color="#8B5CF6" />
      <pointLight position={[-6, -5, 4]} intensity={2.5} color="#F43F5E" />
      <pointLight position={[2, 6, -3]} intensity={2} color="#22D3EE" />
      <Physics gravity={[0, 0, 0]} paused={false}>
        <BoundaryWalls />
        {SHAPES.map((s) => (
          <DragShape key={s.id} {...s} onDragChange={onDragChange} />
        ))}
      </Physics>
    </>
  );
}

export default function PhysicsScene() {
  const [anyDragging, setAnyDragging] = useState(false);
  const draggingSet = useRef(new Set<number>());

  const onDragChange = useCallback((id: number, active: boolean) => {
    if (active) draggingSet.current.add(id);
    else draggingSet.current.delete(id);
    setAnyDragging(draggingSet.current.size > 0);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 52 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent", cursor: anyDragging ? "grabbing" : "default" }}
    >
      <Scene anyDragging={anyDragging} onDragChange={onDragChange} />
    </Canvas>
  );
}
