"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills, skillColors } from "@/lib/data";

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#07070f" }}>

      <div className="pointer-events-none absolute inset-0 dot-grid opacity-35" />

      {/* Center glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-64 rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)" }} />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-5"
        >
          <span className="section-line" style={{ background: "linear-gradient(90deg, #a855f7, #22d3ee)" }} />
          <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-zinc-500">Stack</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-white leading-tight mb-14"
        >
          What I work{" "}
          <span className="gradient-text">with.</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(Object.entries(skills) as [string, string[]][]).map(([category, items], catIdx) => {
            const color = skillColors[category] ?? "#8B5CF6";
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.15 + catIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(8,8,20,0.95)",
                  border: `1px solid ${color}28`,
                  boxShadow: `0 0 32px ${color}12, inset 0 1px 0 ${color}10`,
                }}
              >
                {/* Category header */}
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                  <h3 className="text-sm font-semibold text-white">{category}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((skill, skillIdx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.3 + catIdx * 0.1 + skillIdx * 0.04 }}
                      className="text-xs font-medium px-2.5 py-1 rounded-full text-zinc-300 transition-all duration-200 hover:scale-105 cursor-default"
                      style={{ background: `${color}12`, border: `1px solid ${color}22` }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = `${color}28`;
                        el.style.borderColor = `${color}50`;
                        el.style.color = "#fff";
                        el.style.boxShadow = `0 0 10px ${color}30`;
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = `${color}12`;
                        el.style.borderColor = `${color}22`;
                        el.style.color = "";
                        el.style.boxShadow = "";
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Marquee */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.06))" }} />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-zinc-600">Also familiar with</span>
            <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(255,255,255,0.06))" }} />
          </motion.div>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, #07070f, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left, #07070f, transparent)" }} />
            <div className="marquee-track flex gap-8 whitespace-nowrap w-max">
              {[
                "Swift","Rust","Go","Kotlin","Flutter","Unity","Blender","After Effects",
                "WebGL","Kubernetes","Terraform","MongoDB","Elasticsearch","GraphQL","Prisma",
                "Swift","Rust","Go","Kotlin","Flutter","Unity","Blender","After Effects",
                "WebGL","Kubernetes","Terraform","MongoDB","Elasticsearch","GraphQL","Prisma",
              ].map((item, i) => (
                <span key={i} className="text-sm text-zinc-600 font-mono">
                  {item}<span className="ml-8 text-zinc-800">·</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
