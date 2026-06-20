"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const stats = [
  { value: "AI",   label: "Builder",    accent: "#a78bfa" },
  { value: "CS",   label: "Student",    accent: "#38bdf8" },
  { value: "→ SD", label: "San Diego",  accent: "#c084fc" },
  { value: "Open", label: "to Work",    accent: "#34d399" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#07070f" }}>

      <div className="pointer-events-none absolute inset-0 dot-grid opacity-50" />

      {/* Accent glow top-left */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 65%)" }} />
      <div className="pointer-events-none absolute -bottom-32 -right-20 w-80 h-80 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 65%)" }} />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="section-line" style={{ marginBottom: 0, background: "linear-gradient(90deg,#a78bfa,#38bdf8)" }} />
              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-zinc-500">About Me</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-white leading-tight mb-7"
            >
              I build things<br />
              <span className="gradient-text">that matter.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-zinc-400 leading-relaxed"
              style={{ fontSize: 15 }}
            >
              <p>
                CS student and self-taught developer building at the intersection of AI and design.
                Started coding on my own and never stopped — from Python experiments to full-stack AI research tools.
              </p>
              <p>
                Doing AI research at Penn State, planning to transfer to a UC in San Diego.
                Actively looking for roles where I can keep building real things and growing fast.
              </p>
            </motion.div>

            <motion.a
              href="#contact"
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group inline-flex items-center gap-2 mt-8 text-sm font-semibold"
            >
              <span className="gradient-text">Let&apos;s work together</span>
              <ArrowRight size={14} className="text-violet-400 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.a>
          </div>

          {/* Right — cards */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-6 hover:scale-[1.04] transition-transform duration-300"
                style={{
                  background: "rgba(10,10,22,0.92)",
                  border: `1px solid ${s.accent}30`,
                  boxShadow: `0 0 32px ${s.accent}12, inset 0 1px 0 ${s.accent}10`,
                }}
              >
                <div className="text-3xl font-black mb-1" style={{
                  background: `linear-gradient(135deg, ${s.accent}, #fff)`,
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }}>
                  {s.value}
                </div>
                <div className="text-zinc-500 text-sm font-medium">{s.label}</div>
              </motion.div>
            ))}

            {/* Code snippet card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-2 rounded-2xl p-5"
              style={{
                background: "rgba(8,8,20,0.96)",
                border: "1px solid rgba(167,139,250,0.22)",
                boxShadow: "0 0 40px rgba(139,92,246,0.08), inset 0 1px 0 rgba(167,139,250,0.08)",
              }}
            >
              <div className="flex items-center gap-1.5 mb-3">
                {["#f43f5e","#fbbf24","#10b981"].map(c => (
                  <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.8 }} />
                ))}
                <span className="ml-2 text-[10px] font-mono text-zinc-600">teo.ts</span>
              </div>
              <div className="text-sm font-mono leading-loose">
                <span className="text-violet-400">const</span>{" "}
                <span className="text-white font-semibold">teo</span>{" "}
                <span className="text-zinc-600">=</span>{" "}
                <span className="text-amber-400">{"{"}</span>
                <br />
                <span className="ml-4 text-zinc-500">loves</span>
                <span className="text-zinc-600">: </span>
                <span className="text-cyan-300">[&apos;AI&apos;, &apos;design&apos;, &apos;clean code&apos;]</span>
                <span className="text-zinc-600">,</span>
                <br />
                <span className="ml-4 text-zinc-500">location</span>
                <span className="text-zinc-600">: </span>
                <span className="text-cyan-300">&apos;San Diego bound&apos;</span>
                <span className="text-zinc-600">,</span>
                <br />
                <span className="ml-4 text-zinc-500">available</span>
                <span className="text-zinc-600">: </span>
                <span className="text-emerald-400 font-semibold">true</span>
                <span className="text-zinc-600">,</span>
                <br />
                <span className="text-amber-400">{"}"}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
