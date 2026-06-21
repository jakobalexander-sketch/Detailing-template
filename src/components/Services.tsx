"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const services = [
  {
    id: "01",
    title: "Exterior Detail",
    subtitle: "Hand Wash & Polish",
    description:
      "A meticulous multi-stage exterior cleanse using pH-balanced soaps, iron decontamination, clay bar treatment, and a showroom-quality hand polish that leaves every surface gleaming.",
    features: [
      "pH-balanced hand wash",
      "Iron & tar decontamination",
      "Clay bar treatment",
      "Wheel & tire detail",
      "Glass cleaning",
      "Paint sealant finish",
    ],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1400&auto=format&fit=crop",
    duration: "2–3 hrs",
  },
  {
    id: "02",
    title: "Interior Detail",
    subtitle: "Deep Clean & Restore",
    description:
      "A thorough restoration of every cabin surface — vacuuming, steam cleaning, leather conditioning, odor elimination, and UV protection that returns your interior to showroom glory.",
    features: [
      "Full vacuum & shampoo",
      "Steam cleaning & sanitize",
      "Leather condition & protect",
      "Dashboard & trim restore",
      "Headliner deep clean",
      "Odor elimination treatment",
    ],
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400&auto=format&fit=crop",
    duration: "3–4 hrs",
  },
  {
    id: "03",
    title: "Paint Correction",
    subtitle: "Swirl & Scratch Removal",
    description:
      "Multi-stage machine polishing eliminates swirl marks, light scratches, water spots, and oxidation — restoring up to 95% of the paint's original depth and gloss.",
    features: [
      "Dual-action polishing",
      "Swirl mark removal",
      "Scratch minimization",
      "Water spot treatment",
      "Oxidation removal",
      "Paint depth restoration",
    ],
    image:
      "https://images.unsplash.com/photo-1609429019995-8c40f49535a5?q=80&w=1400&auto=format&fit=crop",
    duration: "6–12 hrs",
  },
  {
    id: "04",
    title: "Ceramic Coating",
    subtitle: "9H Nano Protection",
    description:
      "A professional-grade 9H ceramic coating bonds to the paint at a molecular level, providing years of unmatched protection, hydrophobic self-cleaning, and mirror-like depth.",
    features: [
      "9H hardness ceramic bond",
      "Hydrophobic protection",
      "UV & chemical resistance",
      "2–5 year durability",
      "Mirror-gloss finish",
      "Certificate of application",
    ],
    image:
      "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?q=80&w=1400&auto=format&fit=crop",
    duration: "1–2 days",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-40 bg-[#080808]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-8">
        {/* Section header */}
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
            What We Offer
          </p>
          <h2
            className="text-4xl md:text-6xl font-700 text-[#FAFAFA] mb-7 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Our <span className="gold-text-gradient italic">Services</span>
          </h2>
          <div className="section-divider mb-8" />
          <p
            className="text-[#888888] max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}
          >
            Every service is performed by hand, with professional-grade products,
            and finished to an exacting standard.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="group relative overflow-hidden glass border border-[rgba(201,168,76,0.12)] hover:border-[rgba(201,168,76,0.35)] transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent" />

                <div className="absolute top-5 left-5">
                  <span
                    className="text-[10px] tracking-[0.3em] text-[#C9A84C] uppercase"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {service.id}
                  </span>
                </div>

                <div className="absolute top-5 right-5 glass px-3 py-2">
                  <span
                    className="text-[9px] tracking-[0.2em] uppercase text-[#C9A84C]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {service.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-10">
                <p
                  className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C] mb-3"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {service.subtitle}
                </p>
                <h3
                  className="text-2xl font-600 text-[#FAFAFA] mb-5"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#888888] leading-relaxed mb-8"
                  style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.1rem" }}
                >
                  {service.description}
                </p>

                {/* Features */}
                <ul className="grid grid-cols-2 gap-x-6 gap-y-3 mb-10">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0 opacity-80" />
                      <span className="text-[12px] text-[#BBBBBB] tracking-wide leading-snug">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 group/link"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  <span className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] group-hover/link:text-[#E8C97A] transition-colors duration-300">
                    Book This Service
                  </span>
                  <span className="h-px w-8 bg-[#C9A84C] group-hover/link:w-16 transition-all duration-500" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
    </section>
  );
}
