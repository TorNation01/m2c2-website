"use client";

import { motion } from "framer-motion";

export function MeshBackground({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <motion.div
        className="mesh-blob absolute -left-1/4 top-0 h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-[#0a1628] opacity-90"
        animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="mesh-blob absolute -right-1/4 top-1/4 h-[min(60vw,440px)] w-[min(60vw,440px)] rounded-full bg-[#0f172a] opacity-80"
        animate={{ x: [0, -32, 0], y: [0, 48, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="mesh-blob absolute bottom-0 left-1/3 h-[min(55vw,400px)] w-[min(55vw,400px)] rounded-full bg-[#1e1b4b] opacity-70"
        animate={{ scale: [1, 1.08, 1], x: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-glow)" }}
      />
    </div>
  );
}
