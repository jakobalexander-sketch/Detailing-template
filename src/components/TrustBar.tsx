"use client";

import { motion } from "framer-motion";

const items = [
  { label: "Fully Insured", icon: "◆" },
  { label: "Licensed Professionals", icon: "◆" },
  { label: "100% Satisfaction Guarantee", icon: "◆" },
  { label: "Mobile — We Come to You", icon: "◆" },
  { label: "Premium Products Only", icon: "◆" },
];

export default function TrustBar() {
  return (
    <div className="relative py-5 bg-[#0D0D0D] border-y border-[rgba(201,168,76,0.12)] overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10 pointer-events-none" />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-16 whitespace-nowrap w-max"
      >
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <span className="text-[#C9A84C] text-[8px]">{item.icon}</span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#888888]">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
