"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const reviews = [
  {
    name: "Marcus T.",
    vehicle: "2023 Porsche Cayenne",
    rating: 5,
    review:
      "I've tried three other detailers in the city. None of them come close. The paint correction on my Cayenne brought back a depth and gloss I forgot the car had. The ceramic coating they applied is absolutely flawless — water just beads and rolls off. Worth every penny.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop&crop=face",
    service: "Elite Package",
    date: "2 weeks ago",
  },
  {
    name: "Sophia R.",
    vehicle: "2022 BMW M4",
    rating: 5,
    review:
      "Pristine Detail Co arrived exactly on time, worked quietly and professionally, and left my M4 looking better than the day I drove it off the lot. The interior detail was extraordinary — they got stains out of the leather I thought were permanent. I'm a customer for life.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop&crop=face",
    service: "Premium Package",
    date: "1 month ago",
  },
  {
    name: "James W.",
    vehicle: "2021 Range Rover Sport",
    rating: 5,
    review:
      "The mobile service alone is worth it — they came to my office and detailed my Range Rover while I worked. The before and after photos they sent were dramatic. The exterior shine was incredible and the interior smelled brand new. Absolutely exceptional service.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop&crop=face",
    service: "Premium Package",
    date: "3 weeks ago",
  },
  {
    name: "Aisha K.",
    vehicle: "2023 Mercedes-AMG GT",
    rating: 5,
    review:
      "I was skeptical about mobile detailing, but this team completely changed my mind. They showed up with a full professional setup and treated my AMG GT with the care it deserves. The paint correction removed swirl marks I'd been worried about for months. Phenomenal.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop&crop=face",
    service: "Elite Package",
    date: "1 week ago",
  },
  {
    name: "Daniel C.",
    vehicle: "2020 Tesla Model S",
    rating: 5,
    review:
      "My Tesla hadn't been properly detailed since I bought it. The team from Pristine Detail Co spent 8 hours on it and the result was jaw-dropping. The ceramic coating is exceptional and the customer communication throughout was top-tier. Highly recommend.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop&crop=face",
    service: "Elite Package",
    date: "5 days ago",
  },
  {
    name: "Olivia M.",
    vehicle: "2022 Audi RS6",
    rating: 5,
    review:
      "The attention to detail is unreal. They cleaned areas of my car I didn't even know needed cleaning. The exterior is mirror-perfect and the interior deep clean was thorough beyond belief. Pricing is fair for the quality. This is a world-class service.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop&crop=face",
    service: "Premium Package",
    date: "2 months ago",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#C9A84C">
          <path d="M7 1l1.6 3.3 3.6.5-2.6 2.6.6 3.6L7 9.3l-3.2 1.7.6-3.6L1.8 4.8l3.6-.5L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      id="reviews"
      ref={containerRef}
      className="relative py-40 overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury vehicle background"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#080808]/92" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-8">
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
            Client Stories
          </p>
          <h2
            className="text-4xl md:text-6xl font-700 text-[#FAFAFA] mb-7 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What Our{" "}
            <span className="gold-text-gradient italic">Clients Say</span>
          </h2>
          <div className="section-divider mb-8" />

          <div className="flex items-center justify-center gap-3 mt-2">
            <Stars count={5} />
            <span
              className="text-[#FAFAFA] font-600 text-lg"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              5.0
            </span>
            <span
              className="text-[#666] text-sm"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              · 200+ verified reviews
            </span>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass border border-[rgba(201,168,76,0.12)] hover:border-[rgba(201,168,76,0.3)] p-8 flex flex-col gap-5 transition-all duration-500"
            >
              {/* Top row */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-[rgba(201,168,76,0.3)]">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-[#FAFAFA] font-500 text-sm mb-0.5"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-[#C9A84C] text-[10px] tracking-wide truncate"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {review.vehicle}
                  </p>
                </div>
              </div>

              <Stars count={review.rating} />

              <p
                className="text-[#BBBBBB] leading-relaxed flex-1"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.08rem" }}
              >
                &ldquo;{review.review}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-5 border-t border-[rgba(255,255,255,0.06)]">
                <span
                  className="text-[9px] tracking-[0.25em] uppercase text-[#C9A84C] border border-[rgba(201,168,76,0.25)] px-3 py-1.5"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {review.service}
                </span>
                <span
                  className="text-[10px] text-[#555]"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {review.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
