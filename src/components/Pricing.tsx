"use client";

import { motion } from "framer-motion";

const packages = [
  {
    tier: "Basic",
    tagline: "The Foundation",
    price: "$149",
    priceNote: "Starting from",
    description:
      "A thorough exterior and light interior refresh for drivers who want a clean, confident result.",
    features: [
      "Hand wash & dry",
      "Wheel & tire clean",
      "Window & glass clean",
      "Interior vacuum",
      "Dashboard wipe down",
      "Door jamb clean",
    ],
    notIncluded: [
      "Paint correction",
      "Ceramic coating",
      "Leather conditioning",
      "Odor treatment",
    ],
    highlighted: false,
    badge: null,
  },
  {
    tier: "Premium",
    tagline: "The Standard",
    price: "$349",
    priceNote: "Starting from",
    description:
      "A comprehensive full-detail service combining our exterior and interior packages for a true showroom finish.",
    features: [
      "Full exterior detail",
      "Clay bar decontamination",
      "Iron & tar removal",
      "Full interior deep clean",
      "Leather condition & protect",
      "Steam cleaning & sanitize",
      "Odor elimination",
      "Tire dressing",
      "Paint sealant",
    ],
    notIncluded: ["Paint correction", "Ceramic coating"],
    highlighted: true,
    badge: "Most Popular",
  },
  {
    tier: "Elite",
    tagline: "The Pinnacle",
    price: "$899",
    priceNote: "Starting from",
    description:
      "Our flagship concierge package — full paint correction, 9H ceramic coating, and an obsessive full detail.",
    features: [
      "Everything in Premium",
      "Multi-stage paint correction",
      "Swirl & scratch removal",
      "9H ceramic coating",
      "2-year coating warranty",
      "Engine bay detail",
      "Headlight restoration",
      "Ozone odor treatment",
      "Aftercare kit included",
    ],
    notIncluded: [],
    highlighted: false,
    badge: "Best Value",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-40 bg-[#0D0D0D]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />

      <div className="max-w-6xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <p
            className="text-[10px] tracking-[0.45em] uppercase text-[#C9A84C] mb-5"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Investment
          </p>
          <h2
            className="text-4xl md:text-6xl font-700 text-[#FAFAFA] mb-7 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Choose Your{" "}
            <span className="gold-text-gradient italic">Package</span>
          </h2>
          <div className="section-divider mb-8" />
          <p
            className="text-[#888888] max-w-md mx-auto text-center leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}
          >
            Transparent pricing. No hidden fees. Every package is tailored to
            your vehicle&apos;s specific needs.
          </p>
        </motion.div>

        {/* Packages grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pt-6">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.tier}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative flex flex-col ${
                pkg.highlighted
                  ? "border border-[#C9A84C] bg-[rgba(201,168,76,0.05)]"
                  : "border border-[rgba(201,168,76,0.12)] bg-[rgba(255,255,255,0.02)]"
              } transition-all duration-300 hover:border-[rgba(201,168,76,0.4)]`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span
                    className="btn-gold px-5 py-1.5 text-[9px] tracking-[0.2em] uppercase whitespace-nowrap"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {pkg.badge}
                  </span>
                </div>
              )}

              <div className="p-10 pb-0">
                <p
                  className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C] mb-3"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {pkg.tagline}
                </p>
                <h3
                  className="text-3xl font-700 text-[#FAFAFA] mb-6"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {pkg.tier}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase text-[#555]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {pkg.priceNote}
                  </span>
                  <div className="mt-2">
                    <span
                      className="text-6xl font-700 gold-text-gradient"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {pkg.price}
                    </span>
                  </div>
                </div>

                <p
                  className="text-[#777] leading-relaxed mb-8 pb-8 border-b border-[rgba(255,255,255,0.06)]"
                  style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.05rem" }}
                >
                  {pkg.description}
                </p>
              </div>

              {/* Features */}
              <div className="px-10 pb-10 flex-1 flex flex-col">
                <ul className="space-y-4 mb-10 flex-1">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        className="flex-shrink-0"
                      >
                        <path
                          d="M2.5 7L5.5 10L11.5 3.5"
                          stroke="#C9A84C"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[13px] text-[#BBBBBB] tracking-wide">
                        {feat}
                      </span>
                    </li>
                  ))}
                  {pkg.notIncluded.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3 opacity-30"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        className="flex-shrink-0"
                      >
                        <path
                          d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                          stroke="#666"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[13px] text-[#666] tracking-wide line-through">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center py-4 text-[10px] tracking-[0.3em] uppercase transition-all duration-300 ${
                    pkg.highlighted ? "btn-gold" : "btn-outline-gold"
                  }`}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Get Started
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-[11px] text-[#555] tracking-wide mt-14"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Pricing varies based on vehicle size, condition, and location.
          Contact us for a custom quote.
        </motion.p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
    </section>
  );
}
