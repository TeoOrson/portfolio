"use client";

import { useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#06080e" }}>

      {/* Subtle dot-grid */}
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />

      {/* Right-side glow */}
      <div className="pointer-events-none absolute -right-32 top-1/3 w-80 h-80 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.09) 0%, transparent 70%)" }} />

      <div className="relative max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              className="flex items-center gap-3 mb-5"
            >
              <span className="section-line" style={{ background: "linear-gradient(90deg, #22d3ee, #8b5cf6)" }} />
              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-zinc-500">Selected Work</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-white leading-tight"
            >
              Things I&apos;ve{" "}
              <span className="gradient-text">built.</span>
            </motion.h2>
          </div>

          <motion.a
            href="https://github.com/TeoOrson" target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="hidden md:flex items-center gap-1.5 text-sm text-zinc-500 hover:text-white transition-colors group"
          >
            All projects
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Project = (typeof projects)[number];

function ProjectCard({ project, index, inView }: { project: Project; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 2;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * 2;
    el.style.transition = "box-shadow 0.2s";
    el.style.transform  = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(10px)`;
    el.style.boxShadow  = `0 24px 60px ${project.accent}28, 0 0 0 1px ${project.accent}20`;
    if (shineRef.current) {
      shineRef.current.style.opacity = "1";
      shineRef.current.style.background = `radial-gradient(circle at ${(x+1)*50}% ${(y+1)*50}%, rgba(255,255,255,0.06) 0%, transparent 60%)`;
    }
  }, [project.accent]);

  const onMouseLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s";
    el.style.transform  = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    el.style.boxShadow  = "none";
    if (shineRef.current) shineRef.current.style.opacity = "0";
  }, []);

  return (
    <motion.a
      ref={cardRef}
      href={project.href === "#" ? undefined : project.href}
      target={project.href !== "#" ? "_blank" : undefined}
      rel={project.href !== "#" ? "noopener noreferrer" : undefined}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group block rounded-2xl overflow-hidden relative will-change-transform"
      style={{
        background: "rgba(8,8,20,0.96)",
        border: `1px solid rgba(255,255,255,0.10)`,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
        transformStyle: "preserve-3d",
      }}
    >
      <div ref={shineRef} className="absolute inset-0 z-10 pointer-events-none rounded-2xl transition-opacity duration-300" style={{ opacity: 0 }} />

      {/* Gradient header */}
      <div className={`h-40 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[5rem] font-black opacity-[0.07] text-white tracking-tighter select-none leading-none">
            {project.title[0]}
          </span>
        </div>
        {/* Grid overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(${project.accent}22 1px, transparent 1px), linear-gradient(90deg, ${project.accent}22 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }} />
        {/* Glow dot at top-right corner */}
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full"
          style={{ background: `radial-gradient(circle, ${project.accent}40 0%, transparent 70%)` }} />

        {project.href !== "#" && (
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm"
              style={{ background: `${project.accent}cc` }}>
              <ArrowUpRight size={14} className="text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-white text-lg">{project.title}</h3>
          {project.featured && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ml-2"
              style={{ background: `${project.accent}18`, color: project.accent, border: `1px solid ${project.accent}28` }}>
              Featured
            </span>
          )}
        </div>
        <p className="text-zinc-500 text-sm leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <span key={tag} className="text-[11px] font-mono px-2 py-0.5 rounded-full text-zinc-300"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.11)" }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
