"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  {
    id: 1,
    before:
      "https://images.unsplash.com/photo-1599912027611-484b9fc447af?q=80&w=800&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=800&auto=format&fit=crop",
    label: "Paint Correction",
    vehicle: "2022 Porsche 911",
  },
  {
    id: 2,
    before:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?q=80&w=800&auto=format&fit=crop",
    label: "Ceramic Coating",
    vehicle: "2023 BMW M3",
  },
  {
    id: 3,
    before:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800&auto=format&fit=crop",
    label: "Full Interior Detail",
    vehicle: "2021 Range Rover",
  },
  {
    id: 4,
    before:
      "https://images.unsplash.com/photo-1543796076-3f7e4fc2b8e1?q=80&w=800&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800&auto=format&fit=crop",
    label: "Exterior Restoration",
    vehicle: "2020 Mercedes AMG",
  },
];

type GalleryItem = (typeof galleryItems)[0];

function BeforeAfterCard({ item }: { item: GalleryItem }) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden glass border border-[rgba(201,168,76,0.12)] hover:border-[rgba(201,168,76,0.3)] transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={showAfter ? "after" : "before"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <Image
              src={showAfter ? item.after : item.before}
              alt={`${showAfter ? "After" : "Before"} — ${item.label}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* State label */}
        <div className="absolute top-5 left-5">
          <motion.div
            key={showAfter ? "after-label" : "before-label"}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="glass px-3 py-2"
          >
            <span
              className={`text-[9px] tracking-[0.35em] uppercase font-600 ${
                showAfter ? "text-[#C9A84C]" : "text-[#888888]"
              }`}
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {showAfter ? "After" : "Before"}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <p
          className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C] mb-2"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {item.label}
        </p>
        <h4
          className="text-xl font-500 text-[#FAFAFA] mb-6"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {item.vehicle}
        </h4>

        {/* Toggle */}
        <button
          onClick={() => setShowAfter(!showAfter)}
          className="flex items-center gap-4 group/btn"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#888888] group-hover/btn:text-[#C9A84C] transition-colors duration-300">
            {showAfter ? "View Before" : "Reveal After"}
          </span>
          <div
            className={`relative w-11 h-6 rounded-full transition-colors duration-300 flex-shrink-0 ${
              showAfter ? "bg-[#C9A84C]" : "bg-[#2a2a2a]"
            }`}
          >
            <div
              className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${
                showAfter ? "left-6" : "left-1"
              }`}
            />
          </div>
        </button>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-40 bg-[#080808]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p
            className="text-[10px] tracking-[0.45em] uppercase text-[#C9A84C] mb-5"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Our Work
          </p>
          <h2
            className="text-4xl md:text-6xl font-700 text-[#FAFAFA] mb-7 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Before &amp;{" "}
            <span className="gold-text-gradient italic">After</span>
          </h2>
          <div className="section-divider mb-8" />
          <p
            className="text-[#888888] max-w-md mx-auto text-center leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}
          >
            Toggle between before and after on each vehicle to witness the
            transformation that defines Pristine Detail Co.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-20"
        >
          <p
            className="text-[#777] mb-7"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.15rem" }}
          >
            Want results like these on your vehicle?
          </p>
          <a
            href="#contact"
            className="btn-gold inline-block px-12 py-4 text-[10px] tracking-[0.25em]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Book Your Transformation
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
    </section>
  );
}
