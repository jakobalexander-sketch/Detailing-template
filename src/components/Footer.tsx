"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-[rgba(201,168,76,0.12)]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="#hero" className="flex flex-col mb-6 w-fit">
              <span
                className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Pristine
              </span>
              <span
                className="text-2xl font-700 tracking-[0.1em] uppercase text-[#FAFAFA]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Detail Co
              </span>
            </Link>
            <p
              className="text-[#888888] text-base leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.05rem" }}
            >
              Elite mobile auto detailing brought directly to your door. Every
              vehicle treated as a masterpiece.
            </p>
            <div className="flex gap-4 mt-8">
              {["Instagram", "Facebook", "Google"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[#888888] hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all duration-300"
                  aria-label={social}
                >
                  <span
                    className="text-[9px] tracking-widest uppercase"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-[9px] tracking-[0.35em] uppercase text-[#C9A84C] mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Exterior Detail",
                "Interior Detail",
                "Paint Correction",
                "Ceramic Coating",
                "Fleet Services",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-[#888888] hover:text-[#C9A84C] transition-colors duration-300 text-sm"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4
              className="text-[9px] tracking-[0.35em] uppercase text-[#C9A84C] mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Information
            </h4>
            <ul className="space-y-3">
              {[
                "About Us",
                "Packages & Pricing",
                "Gallery",
                "FAQ",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[#888888] hover:text-[#C9A84C] transition-colors duration-300 text-sm"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <a
                href="tel:+15555555555"
                className="text-[#FAFAFA] hover:text-[#C9A84C] transition-colors duration-300 text-base font-500"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                (555) 555-5555
              </a>
              <p
                className="text-[#555555] text-[10px] tracking-wide mt-1"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Mon–Sat 7am–7pm
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[rgba(255,255,255,0.05)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-[#555555] text-[10px] tracking-wide"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            © {new Date().getFullYear()} Pristine Detail Co. All rights reserved.
          </p>
          <p
            className="text-[#555555] text-[10px] tracking-wide"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Serving the Greater Metro Area
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[#555555] hover:text-[#C9A84C] transition-colors duration-300 text-[10px] tracking-wide"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
