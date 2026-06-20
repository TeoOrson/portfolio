export default function Footer() {
  return (
    <footer className="py-8 px-6" style={{ background: "#07070f", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-black text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}>
            TW
          </div>
          <span className="text-zinc-600 text-sm font-mono">Teo Weaver © {new Date().getFullYear()}</span>
        </div>
        <span className="text-zinc-700 text-xs font-mono">Built with Next.js · Three.js · Framer Motion</span>
      </div>
    </footer>
  );
}
