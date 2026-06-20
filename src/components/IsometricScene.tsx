"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { projects, skills } from "@/lib/data";
import { X } from "lucide-react";

// ─── Floating hotspot card ────────────────────────────────────────────────────

function HotspotCard({
  title,
  subtitle,
  position,
  accentColor = "#a78bfa",
  children,
}: {
  title: string;
  subtitle: string;
  position: [number, number, number];
  accentColor?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Html position={position} center zIndexRange={[100, 200]} distanceFactor={10}>
      <div style={{ fontFamily: "inherit", userSelect: "none" }}>
        {open ? (
          <div
            style={{
              width: 210,
              background: "rgba(8, 10, 20, 0.92)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: 14,
              padding: "14px 16px",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)`,
              position: "relative",
            }}
          >
            <button
              onClick={() => setOpen(false)}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                background: "none",
                border: "none",
                color: "#6b7280",
                cursor: "pointer",
                padding: 2,
                lineHeight: 1,
              }}
            >
              <X size={12} />
            </button>
            <div style={{ color: accentColor, fontWeight: 700, fontSize: 13, marginBottom: 2 }}>
              {title}
            </div>
            <div style={{ color: "#4b5563", fontSize: 11, marginBottom: 12 }}>{subtitle}</div>
            {children}
          </div>
        ) : (
          <button
            onClick={() => setOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(8, 10, 20, 0.88)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 99,
              padding: "7px 12px 7px 14px",
              color: "white",
              fontSize: 12,
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              cursor: "pointer",
              whiteSpace: "nowrap",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            <span style={{ fontWeight: 600, color: accentColor, fontSize: 12 }}>{title}</span>
            <span style={{ color: "#4b5563", fontSize: 11 }}>{subtitle}</span>
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9ca3af",
                fontSize: 14,
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              +
            </div>
          </button>
        )}
      </div>
    </Html>
  );
}

// ─── Scene elements ────────────────────────────────────────────────────────────

function Platform() {
  return (
    <>
      {/* Main top surface */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[12, 0.4, 12]} />
        <meshStandardMaterial color="#0c1120" roughness={0.8} metalness={0.3} />
      </mesh>
      {/* Underside slab */}
      <mesh position={[0, -1.5, 0]}>
        <boxGeometry args={[11.5, 2.6, 11.5]} />
        <meshStandardMaterial color="#08090f" roughness={0.9} metalness={0.2} />
      </mesh>
      {/* Steps down - front right */}
      <mesh position={[3, -0.3, 5.2]}>
        <boxGeometry args={[3, 0.2, 0.8]} />
        <meshStandardMaterial color="#111827" roughness={0.85} metalness={0.25} />
      </mesh>
      <mesh position={[3, -0.6, 5.7]}>
        <boxGeometry args={[3, 0.2, 0.8]} />
        <meshStandardMaterial color="#0f1623" roughness={0.85} metalness={0.25} />
      </mesh>
      {/* Grid lines on floor */}
      <gridHelper
        args={[11.6, 11, "#131d2e", "#131d2e"]}
        position={[0, 0.21, 0]}
      />
    </>
  );
}

function BackWall() {
  return (
    <>
      {/* Main back wall */}
      <mesh position={[0, 4.5, -6]} receiveShadow castShadow>
        <boxGeometry args={[12, 9, 0.28]} />
        <meshStandardMaterial color="#070b14" roughness={0.92} metalness={0.15} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-6, 4.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.28, 9, 12]} />
        <meshStandardMaterial color="#070b14" roughness={0.92} metalness={0.15} />
      </mesh>
      {/* Corner column */}
      <mesh position={[-6, 4.5, -6]} castShadow>
        <boxGeometry args={[0.35, 9, 0.35]} />
        <meshStandardMaterial color="#0a0e18" roughness={0.9} metalness={0.3} />
      </mesh>
    </>
  );
}

function LargeScreen() {
  return (
    <group position={[-1, 4.2, -5.82]}>
      {/* Outer bezel */}
      <mesh castShadow>
        <boxGeometry args={[5.5, 3.4, 0.1]} />
        <meshStandardMaterial color="#0d1117" roughness={0.4} metalness={0.85} />
      </mesh>
      {/* Screen surface - dark with code glow */}
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[5.2, 3.1]} />
        <meshBasicMaterial color="#060a16" />
      </mesh>
      {/* Code highlight lines (emissive strips) */}
      {[0.8, 0.4, 0.0, -0.4, -0.8].map((y, i) => (
        <mesh key={i} position={[(-0.8 + i * 0.15), y, 0.08]}>
          <planeGeometry args={[3.5 - i * 0.3, 0.04]} />
          <meshBasicMaterial
            color={["#8b5cf6", "#22d3ee", "#8b5cf6", "#a855f7", "#22d3ee"][i]}
            transparent
            opacity={0.35 + i * 0.05}
          />
        </mesh>
      ))}
      {/* Purple nebula in background of screen */}
      <mesh position={[1.2, 0.3, 0.075]}>
        <planeGeometry args={[2.5, 2.2]} />
        <meshBasicMaterial color="#1e1b4b" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function Desk() {
  return (
    <group position={[-2.5, 0.2, -3.5]}>
      {/* Surface */}
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 0.07, 1.6]} />
        <meshStandardMaterial color="#1a2234" roughness={0.5} metalness={0.45} />
      </mesh>
      {/* Legs */}
      {([ [-1.8, -0.65], [1.8, -0.65], [-1.8, 0.65], [1.8, 0.65] ] as [number, number][]).map(([x, z], i) => (
        <mesh key={i} position={[x, 0.52, z]} castShadow>
          <boxGeometry args={[0.07, 1.0, 0.07]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      {/* Small monitor */}
      <mesh position={[0.3, 1.65, -0.5]} castShadow>
        <boxGeometry args={[1.6, 1.0, 0.06]} />
        <meshStandardMaterial
          color="#0d1117"
          emissive="#312e81"
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      <mesh position={[0.3, 1.22, -0.48]}>
        <cylinderGeometry args={[0.03, 0.05, 0.38, 8]} />
        <meshStandardMaterial color="#374151" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Keyboard */}
      <mesh position={[-0.1, 1.1, 0.15]} castShadow>
        <boxGeometry args={[1.4, 0.03, 0.45]} />
        <meshStandardMaterial color="#111827" roughness={0.8} metalness={0.3} />
      </mesh>
      {/* Mouse */}
      <mesh position={[0.85, 1.1, 0.2]} castShadow>
        <boxGeometry args={[0.22, 0.03, 0.35]} />
        <meshStandardMaterial color="#0f172a" roughness={0.7} metalness={0.4} />
      </mesh>
      {/* Desk lamp */}
      <mesh position={[-1.6, 1.5, -0.5]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
        <meshStandardMaterial color="#374151" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-1.5, 1.9, -0.3]} rotation={[0.3, 0, -0.4]}>
        <cylinderGeometry args={[0.15, 0.12, 0.08, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

function Bookshelf() {
  return (
    <group position={[-5.55, 1.8, -1.5]}>
      {/* Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.5, 4, 3]} />
        <meshStandardMaterial color="#111827" roughness={0.85} metalness={0.2} />
      </mesh>
      {/* Shelves */}
      {[-1.2, -0.3, 0.6, 1.5].map((y, i) => (
        <mesh key={i} position={[0.27, y, 0]} castShadow>
          <boxGeometry args={[0.06, 0.04, 2.8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} metalness={0.3} />
        </mesh>
      ))}
      {/* Books (colored boxes on shelves) */}
      {[
        { y: -0.9, z: -1.0, color: "#7c3aed", h: 0.55 },
        { y: -0.9, z: -0.7, color: "#1d4ed8", h: 0.6 },
        { y: -0.9, z: -0.4, color: "#065f46", h: 0.5 },
        { y: -0.9, z: -0.1, color: "#9f1239", h: 0.58 },
        { y: -0.9, z:  0.2, color: "#92400e", h: 0.52 },
        { y: -0.9, z:  0.5, color: "#4c1d95", h: 0.56 },
        { y:  0.0, z: -0.9, color: "#1e40af", h: 0.55 },
        { y:  0.0, z: -0.5, color: "#7c3aed", h: 0.6 },
        { y:  0.0, z: -0.1, color: "#064e3b", h: 0.5 },
        { y:  0.9, z: -0.8, color: "#831843", h: 0.58 },
        { y:  0.9, z: -0.4, color: "#4338ca", h: 0.52 },
      ].map((b, i) => (
        <mesh key={i} position={[0.22, b.y, b.z]} castShadow>
          <boxGeometry args={[0.14, b.h, 0.17]} />
          <meshStandardMaterial color={b.color} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

// Animated hologram on the center table
function Hologram() {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const r3 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (r1.current) r1.current.rotation.y = t * 0.9;
    if (r2.current) { r2.current.rotation.y = -t * 0.65; r2.current.rotation.x = t * 0.35; }
    if (r3.current) { r3.current.rotation.y = t * 0.5; r3.current.rotation.z = t * 0.45; }
    if (core.current) {
      core.current.rotation.y = t * 1.4;
      core.current.rotation.x = t * 0.8;
      core.current.scale.setScalar(0.88 + Math.sin(t * 2.5) * 0.06);
    }
  });

  return (
    <group position={[1.5, 1.3, 1.5]}>
      {/* Hologram table */}
      <mesh position={[0, -0.95, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.55, 0.12, 32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.85} />
      </mesh>
      {/* Table legs */}
      {([0, 1, 2, 3] as const).map((i) => (
        <mesh key={i} position={[Math.cos((i / 4) * Math.PI * 2) * 0.5, -1.25, Math.sin((i / 4) * Math.PI * 2) * 0.5]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.55, 6]} />
          <meshStandardMaterial color="#374151" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      {/* Core */}
      <mesh ref={core}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color="#1e1b4b"
          emissive="#8b5cf6"
          emissiveIntensity={2}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Rings */}
      <mesh ref={r1}>
        <torusGeometry args={[0.5, 0.018, 8, 72]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.85} />
      </mesh>
      <mesh ref={r2}>
        <torusGeometry args={[0.65, 0.012, 8, 72]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} />
      </mesh>
      <mesh ref={r3}>
        <torusGeometry args={[0.78, 0.008, 8, 72]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function Sofa() {
  return (
    <group position={[3.2, 0.2, 2.2]}>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.38, 1.0]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.92} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.9, -0.38]} castShadow>
        <boxGeometry args={[2.2, 0.72, 0.18]} />
        <meshStandardMaterial color="#1a3354" roughness={0.92} metalness={0.1} />
      </mesh>
      {([-1.0, 1.0] as const).map((x, i) => (
        <mesh key={i} position={[x, 0.72, 0]} castShadow>
          <boxGeometry args={[0.2, 0.44, 1.0]} />
          <meshStandardMaterial color="#1a2e4a" roughness={0.92} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

function CoffeeTable() {
  return (
    <group position={[2.0, 0.2, 0.5]}>
      <mesh position={[0, 0.46, 0]} castShadow>
        <boxGeometry args={[1.4, 0.06, 0.8]} />
        <meshStandardMaterial color="#1a2234" roughness={0.35} metalness={0.65} transparent opacity={0.88} />
      </mesh>
      {([ [-0.6, -0.32], [0.6, -0.32], [-0.6, 0.32], [0.6, 0.32] ] as [number, number][]).map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.42, 8]} />
          <meshStandardMaterial color="#374151" metalness={0.92} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function Plant({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.1, 0.44, 12]} />
        <meshStandardMaterial color="#2d1b09" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow>
        <sphereGeometry args={[0.32, 16, 12]} />
        <meshStandardMaterial
          color="#14532d"
          roughness={0.95}
          emissive="#052e16"
          emissiveIntensity={0.25}
        />
      </mesh>
      {/* Second bush layer */}
      <mesh position={[0.1, 0.8, 0.1]} castShadow>
        <sphereGeometry args={[0.22, 12, 10]} />
        <meshStandardMaterial color="#166534" roughness={0.95} emissive="#052e16" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

function Railings() {
  const frontPosts = [-4.5, -3, -1.5, 0, 1.5].map((z) => ({ x: 5.8, z }));
  const sidePosts  = [-4.5, -3, -1.5, 0, 1.5].map((z) => ({ x: z, z: 5.8 }));

  return (
    <>
      {[...frontPosts, ...sidePosts].map(({ x, z }, i) => (
        <mesh key={i} position={[x, 0.9, z]} castShadow>
          <boxGeometry args={[0.055, 1.6, 0.055]} />
          <meshStandardMaterial color="#374151" metalness={0.75} roughness={0.3} />
        </mesh>
      ))}
      {/* Rail caps */}
      <mesh position={[5.8, 1.65, 0.65]}>
        <boxGeometry args={[0.06, 0.06, 11]} />
        <meshStandardMaterial color="#4b5563" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0.65, 1.65, 5.8]}>
        <boxGeometry args={[11, 0.06, 0.06]} />
        <meshStandardMaterial color="#4b5563" metalness={0.75} roughness={0.3} />
      </mesh>
    </>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.08} />
      {/* Overhead cool */}
      <pointLight position={[0, 10, 0]} intensity={4} color="#6366f1" />
      {/* Desk lamp warm */}
      <pointLight position={[-3.8, 2.5, -3.5]} intensity={12} color="#fbbf24" distance={5} decay={2} />
      {/* Monitor glow */}
      <pointLight position={[-1, 4.2, -5]} intensity={8} color="#6366f1" distance={7} decay={2} />
      {/* Hologram pulse */}
      <pointLight position={[1.5, 2.5, 1.5]} intensity={14} color="#8b5cf6" distance={5} decay={2} />
      {/* Cyan accent (right side) */}
      <pointLight position={[5, 2, -1]} intensity={7} color="#22d3ee" distance={7} decay={2} />
      {/* Rose/purple ambient fill */}
      <pointLight position={[-4, 3, 4]} intensity={5} color="#f43f5e" distance={8} decay={2} />
      {/* Under-platform glow */}
      <pointLight position={[0, -2, 0]} intensity={4} color="#1e1b4b" distance={8} decay={2} />
    </>
  );
}

// ─── Card content ─────────────────────────────────────────────────────────────

function ProjectsContent() {
  return (
    <div>
      {projects.map((p) => (
        <div
          key={p.id}
          style={{ marginBottom: 10, paddingBottom: 8, borderBottom: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 12, marginBottom: 2 }}>{p.title}</div>
          <div style={{ color: "#6b7280", fontSize: 10, lineHeight: 1.4 }}>
            {p.tags.slice(0, 3).join(" · ")}
          </div>
        </div>
      ))}
    </div>
  );
}

function AboutContent() {
  return (
    <p style={{ color: "#9ca3af", fontSize: 11, lineHeight: 1.6 }}>
      CS student & self-taught developer building at the intersection of AI and design.
      Doing AI research at Penn State, planning to transfer to a UC in San Diego.
      <br /><br />
      <span style={{ color: "#10b981" }}>● Open to work</span>
    </p>
  );
}

function SkillsContent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
      {Object.values(skills).flat().slice(0, 9).map((s) => (
        <span
          key={s}
          style={{
            background: "rgba(139,92,246,0.12)",
            border: "1px solid rgba(139,92,246,0.25)",
            borderRadius: 4,
            padding: "2px 6px",
            color: "#c4b5fd",
            fontSize: 10,
          }}
        >
          {s}
        </span>
      ))}
    </div>
  );
}

function ContactContent() {
  return (
    <div style={{ fontSize: 11 }}>
      <div style={{ color: "#9ca3af", marginBottom: 6 }}>robear1353@gmail.com</div>
      <a
        href="https://github.com/TeoOrson"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#a78bfa", display: "block", marginBottom: 4 }}
      >
        github.com/TeoOrson
      </a>
      <a
        href="https://www.linkedin.com/in/teo-weaver/"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#a78bfa", display: "block" }}
      >
        linkedin/teo-weaver
      </a>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function IsometricScene() {
  return (
    <Canvas
      camera={{ position: [11, 10, 11], fov: 38 }}
      shadows
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <fog attach="fog" args={["#070b14", 20, 38]} />

      <Lighting />

      {/* Room */}
      <Platform />
      <BackWall />
      <LargeScreen />
      <Desk />
      <Bookshelf />
      <Hologram />
      <Sofa />
      <CoffeeTable />
      <Railings />

      {/* Plants */}
      <Plant position={[-5.4, 0.2,  5.2]} scale={1.1} />
      <Plant position={[ 5.2, 0.2,  5.2]} scale={0.9} />
      <Plant position={[-5.4, 0.2, -4.5]} scale={1.0} />
      <Plant position={[ 5.2, 0.2, -2.5]} scale={0.85} />
      <Plant position={[ 4.5, 0.2,  0.5]} scale={0.8} />

      {/* Floating hotspot cards */}
      <HotspotCard title="Projects" subtitle="Explore my work"     position={[-2, 5.5, -3]}  accentColor="#a78bfa">
        <ProjectsContent />
      </HotspotCard>

      <HotspotCard title="About"    subtitle="Get to know me"      position={[ 5, 5, -2]}   accentColor="#22d3ee">
        <AboutContent />
      </HotspotCard>

      <HotspotCard title="Skills"   subtitle="What I bring"        position={[ 5.5, 3.5, 2.5]} accentColor="#a855f7">
        <SkillsContent />
      </HotspotCard>

      <HotspotCard title="Contact"  subtitle="Let's build together" position={[ 3.5, 2.5, 5.5]} accentColor="#10b981">
        <ContactContent />
      </HotspotCard>

      <OrbitControls
        enablePan={false}
        minDistance={10}
        maxDistance={24}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.3}
        enableDamping
        dampingFactor={0.06}
        target={[0, 1, 0]}
      />
    </Canvas>
  );
}
