"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    // Direct DOM transform — no RAF loop, no spring lag, zero jank
    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      if (el.style.opacity === "0") el.style.opacity = "1";
    };

    const onEnter = () => el.classList.add("cursor--hover");
    const onLeave = () => el.classList.remove("cursor--hover");

    const bindHover = () =>
      document.querySelectorAll("a, button, [role='button']").forEach((node) => {
        node.addEventListener("mouseenter", onEnter);
        node.addEventListener("mouseleave", onLeave);
      });

    // Re-bind whenever DOM changes (dynamic content)
    const obs = new MutationObserver(bindHover);
    obs.observe(document.body, { childList: true, subtree: true });
    bindHover();

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      obs.disconnect();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden
      style={{ opacity: 0 }}
      className="cursor"
    />
  );
}
