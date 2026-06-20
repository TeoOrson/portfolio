"use client";

import { useRef, useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";
import { socials } from "@/lib/data";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:robear1353@gmail.com?subject=Hey Teo — from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`;
    setSent(true);
  };

  const inputClass = "w-full rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none transition-all duration-200";
  const inputStyle = {
    background: "rgba(10,10,22,0.9)",
    border: "1px solid rgba(255,255,255,0.08)",
  };
  const inputFocusStyle = "focus:border-violet-500/50 focus:shadow-[0_0_0_2px_rgba(124,58,237,0.12)]";

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#06080e" }}>

      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />

      {/* Ambient glows */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)" }} />
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)" }} />

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center justify-center gap-3 mb-5"
        >
          <span className="section-line" style={{ background: "linear-gradient(90deg, #10b981, #22d3ee)" }} />
          <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-zinc-500">Get In Touch</span>
          <span className="section-line" style={{ background: "linear-gradient(90deg, #22d3ee, #10b981)", transform: "scaleX(-1)" }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white leading-tight mb-4 text-center"
        >
          Let&apos;s build<br />
          <span className="gradient-text">something great.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="text-zinc-500 text-center mb-14 max-w-md mx-auto text-[15px]"
        >
          Whether you have a project in mind or just want to connect — my inbox is always open.
        </motion.p>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="md:col-span-3 space-y-4"
          >
            {sent ? (
              <div className="rounded-2xl p-10 text-center"
                style={{ background: "rgba(10,10,22,0.9)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <div className="text-4xl mb-4">✦</div>
                <p className="text-white font-semibold text-lg mb-1">Opening your email app…</p>
                <p className="text-zinc-500 text-sm">I&apos;ll get back to you as soon as I can.</p>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required type="text" placeholder="Name"
                    value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className={`${inputClass} ${inputFocusStyle}`} style={inputStyle} />
                  <input required type="email" placeholder="Email"
                    value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className={`${inputClass} ${inputFocusStyle}`} style={inputStyle} />
                </div>
                <textarea required rows={5} placeholder="Tell me about your project…"
                  value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  className={`${inputClass} ${inputFocusStyle} resize-none`} style={inputStyle} />
                <button type="submit"
                  className="group w-full py-3.5 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_28px_rgba(124,58,237,0.35)]"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}>
                  Send Message
                  <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </>
            )}
          </motion.form>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 flex flex-col gap-5"
          >
            <p className="text-zinc-500 text-sm">Or reach me directly</p>

            <div className="space-y-2.5">
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-between group p-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02]"
                  style={{ background: "rgba(10,10,22,0.85)", border: "1px solid rgba(255,255,255,0.06)" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.3)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"}
                >
                  <span className="text-sm font-medium text-zinc-400 group-hover:text-white transition-colors">{s.label}</span>
                  <ArrowUpRight size={14} className="text-zinc-600 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>

            {/* Status card */}
            <div className="mt-auto rounded-xl p-4"
              style={{ background: "rgba(10,10,22,0.9)", border: "1px solid rgba(16,185,129,0.18)" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 status-dot"
                  style={{ boxShadow: "0 0 6px #10b981" }} />
                <span className="text-xs text-zinc-300 font-mono font-medium">Available for work</span>
              </div>
              <p className="text-zinc-600 text-xs leading-relaxed">
                Open to full-time roles, internships, and freelance — especially in San Diego or remote.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
