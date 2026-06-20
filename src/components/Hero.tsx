"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowDown } from "lucide-react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

// ─── Terminal loading screen ──────────────────────────────────────────────────
const LINES = [
  "> INITIALIZING PORTFOLIO_V2...",
  "> LOADING PARTICLE SYSTEMS...",
  "> COMPILING SHADERS...",
  "> RENDERING ENVIRONMENT...",
  "> ALL SYSTEMS NOMINAL.",
];

function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [lines,    setLines]    = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [exiting,  setExiting]  = useState(false);

  useEffect(() => {
    let i = 0;
    const next = () => {
      if (i >= LINES.length) {
        setTimeout(() => { setExiting(true); setTimeout(onDone, 550); }, 360);
        return;
      }
      setLines(prev => [...prev, LINES[i++]]);
      setProgress(Math.round((i / LINES.length) * 100));
      setTimeout(next, 260 + Math.random() * 130);
    };
    const t = setTimeout(next, 220);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={exiting ? { opacity: 0, scale: 1.05 } : { opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "#0d0005",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-geist-mono)",
      }}
    >
      {/* TW monogram */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: 76, height: 76, borderRadius: 18,
          background: "linear-gradient(135deg, #ff1a1a 0%, #cc0000 100%)",
          boxShadow: "0 0 40px rgba(255,26,26,0.65), 0 0 90px rgba(255,26,26,0.25)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 26, fontWeight: 900, color: "#fff", marginBottom: 44,
          fontFamily: "var(--font-geist-sans)", letterSpacing: "-0.02em",
        }}
      >
        TW
      </motion.div>

      {/* Terminal panel */}
      <div style={{
        width: "min(420px, 88vw)", padding: "22px 24px",
        borderRadius: 12,
        background: "rgba(255,26,26,0.03)",
        border: "1px solid rgba(255,26,26,0.14)",
        marginBottom: 22,
        minHeight: 120,
      }}>
        {lines.map((line, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              fontSize: 11, marginBottom: 7, letterSpacing: "0.03em",
              color: idx === lines.length - 1 ? "#ff4444" : "rgba(255,255,255,0.38)",
            }}
          >
            {line}
            {idx === lines.length - 1 && !exiting && (
              <span style={{
                display: "inline-block", width: 7, height: 12,
                background: "#ff4444", marginLeft: 3, verticalAlign: "middle",
                animation: "loader-blink 0.9s step-end infinite",
              }} />
            )}
          </motion.div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{
        width: "min(420px, 88vw)", height: 2,
        background: "rgba(255,26,26,0.10)", borderRadius: 2, overflow: "hidden",
      }}>
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          style={{
            height: "100%", borderRadius: 2,
            background: "linear-gradient(90deg, #ff1a1a, #ffc850)",
          }}
        />
      </div>

      <div style={{
        marginTop: 10, fontSize: 10, letterSpacing: "0.14em",
        color: "rgba(255,26,26,0.45)",
      }}>
        {progress}%
      </div>

      <style>{`
        @keyframes loader-blink {
          0%,100%{ opacity:1; } 50%{ opacity:0; }
        }
      `}</style>
    </motion.div>
  );
}

// ─── Code-rain canvas (2D, 20 fps, zero GPU pressure) ────────────────────────
function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const chars = "01アイウエオカキクケコ<>{}[]()=+;:/\\#$10110100".split("");
    const colW  = 20;
    const cols  = Math.ceil(window.innerWidth / colW);
    const drops: number[] = Array.from({ length: cols }, () => Math.random() * -80);

    let raf = 0, last = 0;

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 52) return; // ~19 fps
      last = t;

      ctx.fillStyle = "rgba(13,0,5,0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `11px "Geist Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const y  = drops[i] * 15;
        // Head char = gold, trail = red
        ctx.fillStyle = drops[i] > 2 ? "rgba(255,26,26,0.55)" : "rgba(255,195,50,0.9)";
        ctx.fillText(ch, i * colW, y);
        if (y > canvas.height && Math.random() > 0.974) drops[i] = 0;
        drops[i] += 0.6;
      }
    };

    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute", inset: 0,
        opacity: 0.08, pointerEvents: "none", zIndex: 2,
      }}
    />
  );
}

// ─── Nav links ────────────────────────────────────────────────────────────────
const NAV = ["About", "Work", "Skills", "Contact"] as const;

// ─── Hero ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen key="loader" onDone={done} />}</AnimatePresence>

      <section
        id="home"
        style={{
          position: "relative", width: "100%", height: "100dvh",
          overflow: "hidden",
          // Dark red-tinted void — not plain black
          background: "radial-gradient(ellipse 100% 70% at 50% -10%, #1f0008 0%, #110004 35%, #0a0002 65%, #070001 100%)",
        }}
      >
        {/* 3D particle scene — mounted immediately so it warms up behind the loader */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1, opacity: loading ? 0 : 1, transition: "opacity 0.6s" }}>
          <HeroScene />
        </div>

        {/* Code rain overlay */}
        <CodeRain />

        {/* Radial vignette — darkens edges */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none",
          background: "radial-gradient(ellipse at 50% 50%, transparent 28%, rgba(7,0,1,0.80) 100%)",
        }} />

        {/* ── Navigation ── */}
        <motion.header
          initial={{ opacity: 0, y: -18 }}
          animate={!loading ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "absolute", top: 0, left: 0, right: 0, zIndex: 30,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "18px 28px",
            background: "linear-gradient(to bottom, rgba(7,0,1,0.92) 0%, transparent 100%)",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: "linear-gradient(135deg, #ff1a1a, #cc0000)",
              boxShadow: "0 0 18px rgba(255,26,26,0.55)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 900, color: "#fff",
              fontFamily: "var(--font-geist-sans)",
            }}>TW</div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: "#fff", lineHeight: 1 }}>
                TEO WEAVER
              </div>
              <div style={{ fontSize: 8, letterSpacing: "0.28em", color: "rgba(255,255,255,0.3)", marginTop: 2 }}>
                DEVELOPER
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", gap: 24 }} className="hidden-mobile">
            {NAV.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{
                fontSize: 11, fontWeight: 500, letterSpacing: "0.07em",
                color: "rgba(255,255,255,0.45)", textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#ff4444")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Right */}
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "#4ade80", fontWeight: 600, letterSpacing: "0.06em" }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 6px #4ade80", display: "inline-block", animation: "status-pulse 2.2s ease-in-out infinite" }} />
              Available
            </div>
            <a href="#contact" style={{
              padding: "7px 16px", borderRadius: 7,
              background: "linear-gradient(135deg, #ff1a1a, #cc0000)",
              boxShadow: "0 0 18px rgba(255,26,26,0.45)",
              border: "1px solid rgba(255,80,80,0.35)",
              fontSize: 11, fontWeight: 700, color: "#fff", textDecoration: "none",
              letterSpacing: "0.05em",
            }}>
              Hire Me
            </a>
          </div>
        </motion.header>

        {/* ── Hero content ── */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 10,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          textAlign: "center", padding: "0 20px",
        }}>
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 48, scale: 0.90 }}
            animate={!loading ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-geist-sans)",
              fontSize: "clamp(3.8rem, 13vw, 10.5rem)",
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: "-0.035em",
              color: "#fff",
              marginBottom: 0,
              textShadow: "0 0 80px rgba(255,26,26,0.20), 0 0 160px rgba(255,26,26,0.08)",
            }}
          >
            TEO
            <br />
            <span style={{
              background: "linear-gradient(125deg, #ff1a1a 0%, #ff5555 38%, #ffc850 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              WEAVER
            </span>
          </motion.h1>

          {/* Separator line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={!loading ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: 56, height: 1.5,
              background: "linear-gradient(90deg, transparent, #ff1a1a, #ffc850, transparent)",
              margin: "26px auto 20px",
            }}
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={!loading ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.48 }}
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "clamp(9px, 1.1vw, 12px)",
              letterSpacing: "0.24em",
              color: "rgba(255,255,255,0.38)",
              textTransform: "uppercase",
              marginBottom: 22,
            }}
          >
            Full-Stack Engineer&nbsp;&nbsp;·&nbsp;&nbsp;AI Builder&nbsp;&nbsp;·&nbsp;&nbsp;CS Student
          </motion.p>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={!loading ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.58 }}
            style={{
              maxWidth: 400,
              fontSize: "clamp(13px, 1.2vw, 15px)",
              lineHeight: 1.72,
              color: "rgba(255,255,255,0.46)",
              fontFamily: "var(--font-geist-sans)",
              marginBottom: 38,
            }}
          >
            Building AI-powered apps and creative developer tools.
            CS student doing research at Penn State — shipping products that push what&apos;s possible.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={!loading ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.68 }}
            style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}
          >
            {/* Primary */}
            <a
              href="#contact"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "13px 28px", borderRadius: 10,
                background: "linear-gradient(135deg, #ff1a1a, #cc0000)",
                boxShadow: "0 0 28px rgba(255,26,26,0.50), 0 0 60px rgba(255,26,26,0.15)",
                border: "1px solid rgba(255,90,90,0.40)",
                color: "#fff", fontWeight: 700, fontSize: 13,
                textDecoration: "none", letterSpacing: "0.05em",
                transition: "box-shadow 0.22s, transform 0.22s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = "0 0 42px rgba(255,26,26,0.75), 0 0 90px rgba(255,26,26,0.25)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = "0 0 28px rgba(255,26,26,0.50), 0 0 60px rgba(255,26,26,0.15)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Hire Me <ArrowRight size={13} />
            </a>

            {/* Secondary */}
            <a
              href="#projects"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "13px 28px", borderRadius: 10,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.11)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                color: "rgba(255,255,255,0.65)",
                fontWeight: 500, fontSize: 13,
                textDecoration: "none", letterSpacing: "0.04em",
                transition: "background 0.2s, border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,26,26,0.32)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.11)";
                e.currentTarget.style.color = "rgba(255,255,255,0.65)";
              }}
            >
              View Work <ArrowRight size={13} />
            </a>
          </motion.div>
        </div>

        {/* ── Bottom bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={!loading ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.82 }}
          style={{
            position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 20,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 28px",
            background: "rgba(7,0,1,0.72)",
            borderTop: "1px solid rgba(255,26,26,0.07)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 5px #4ade80", display: "inline-block" }} />
              LIVE
            </span>
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.16)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
              PORTFOLIO_V2.0
            </span>
          </div>

          <div style={{ display: "flex", gap: 22, fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "var(--font-geist-mono)" }} className="hidden-mobile">
            <span>⟳ PARALLAX</span>
            <span>↓ SCROLL</span>
            <span>◎ EXPLORE</span>
          </div>

          <div style={{ display: "flex", gap: 18 }}>
            {[
              { l: "GitHub",   h: "https://github.com/TeoOrson",                   ext: true },
              { l: "LinkedIn", h: "https://www.linkedin.com/in/teo-weaver/",       ext: true },
              { l: "Email",    h: "mailto:neodangweaver@gmail.com",                ext: false },
            ].map(({ l, h, ext }) => (
              <a key={l} href={h} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}
                style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", textDecoration: "none", letterSpacing: "0.07em", fontFamily: "var(--font-geist-mono)", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#ff4444")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
              >{l}</a>
            ))}
          </div>
        </motion.div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={!loading ? { opacity: 1 } : {}}
          transition={{ delay: 1.3, duration: 0.6 }}
          style={{
            position: "absolute", bottom: 62, left: "50%", transform: "translateX(-50%)",
            zIndex: 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: 8, letterSpacing: "0.32em", color: "rgba(255,255,255,0.18)", fontFamily: "var(--font-geist-mono)" }}>
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={12} color="rgba(255,26,26,0.5)" />
          </motion.div>
        </motion.div>

        <style>{`
          @keyframes status-pulse { 0%,100%{opacity:1;} 50%{opacity:0.35;} }
          @media (max-width: 640px) { .hidden-mobile { display: none !important; } }
        `}</style>
      </section>
    </>
  );
}
