"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About",   href: "#about"    },
  { label: "Work",    href: "#projects" },
  { label: "Skills",  href: "#skills"   },
  { label: "Contact", href: "#contact"  },
];

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Only appear after user scrolls past the hero (viewport height)
      setVisible(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -64, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 inset-x-0 z-50 py-3"
          style={{
            background: "rgba(7,7,15,0.88)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            backdropFilter: "blur(18px)",
          }}
        >
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2.5">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-white"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #6366f1)",
                  boxShadow: "0 0 14px rgba(124,58,237,0.4)",
                }}
              >
                TW
              </div>
              <span className="text-sm font-bold tracking-widest text-white/80">TEO WEAVER</span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="text-[13px] font-medium text-zinc-400 hover:text-white transition-colors duration-200 relative group"
                >
                  {label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-violet-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              <a
                href="#contact"
                className="text-[12px] font-semibold px-4 py-1.5 rounded-lg text-white transition-all duration-200 hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
              >
                Hire Me
              </a>
            </nav>

            {/* Mobile burger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              <div className="w-5 flex flex-col gap-1.5">
                <span className={`h-px bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`h-px bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`h-px bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{ background: "rgba(10,10,20,0.98)", borderTop: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="flex flex-col px-6 py-4 gap-1">
                  {links.map(({ label, href }) => (
                    <a
                      key={href}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="py-2.5 text-sm text-zinc-300 hover:text-white transition-colors"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
