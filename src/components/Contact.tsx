"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-40 bg-[#0D0D0D] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />

      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#C9A84C]/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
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
            Get In Touch
          </p>
          <h2
            className="text-4xl md:text-6xl font-700 text-[#FAFAFA] mb-7 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Book Your{" "}
            <span className="gold-text-gradient italic">Detail</span>
          </h2>
          <div className="section-divider mb-8" />
          <p
            className="text-[#888888] max-w-md mx-auto text-center leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}
          >
            Reserve your appointment today. We&apos;ll confirm within 2 hours and
            arrive fully equipped to transform your vehicle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            {/* Image */}
            <div className="relative h-52 overflow-hidden border border-[rgba(201,168,76,0.15)]">
              <Image
                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=800&auto=format&fit=crop"
                alt="Detailing service"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 to-transparent" />
            </div>

            {/* Phone CTA */}
            <div className="glass border border-[rgba(201,168,76,0.15)] p-8">
              <p
                className="text-[9px] tracking-[0.35em] uppercase text-[#C9A84C] mb-2"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Call or Text Anytime
              </p>
              <a
                href="tel:+15555555555"
                className="block text-3xl font-700 text-[#FAFAFA] hover:text-[#C9A84C] transition-colors duration-300"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                (555) 555-5555
              </a>
              <p
                className="text-[#888888] text-sm mt-2"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Available Mon–Sat, 7am–7pm
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                {
                  label: "Service Area",
                  value: "Greater Metro Area • 30-mile radius",
                },
                {
                  label: "Email",
                  value: "info@pristinedetailco.com",
                },
                {
                  label: "Response Time",
                  value: "Within 2 hours during business hours",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 pb-4 border-b border-[rgba(255,255,255,0.06)]"
                >
                  <span
                    className="text-[9px] tracking-[0.3em] uppercase text-[#C9A84C]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="text-[#BBBBBB] text-sm"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass border border-[rgba(201,168,76,0.3)] p-12 text-center"
              >
                <div className="w-16 h-16 rounded-full border border-[#C9A84C] flex items-center justify-center mx-auto mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12L10 17L19 7"
                      stroke="#C9A84C"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3
                  className="text-2xl font-600 text-[#FAFAFA] mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Request Received
                </h3>
                <p
                  className="text-[#888888] text-lg"
                  style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.1rem" }}
                >
                  We&apos;ll be in touch within 2 hours to confirm your booking.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass border border-[rgba(201,168,76,0.12)] p-8 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { name: "name", label: "Full Name", type: "text", placeholder: "John Smith" },
                    { name: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 000-0000" },
                    { name: "email", label: "Email Address", type: "email", placeholder: "john@email.com" },
                    { name: "vehicle", label: "Your Vehicle", type: "text", placeholder: "2023 BMW M3" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label
                        className="block text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name as keyof typeof form]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] px-4 py-3 text-[#FAFAFA] text-sm placeholder-[#555555] outline-none focus:border-[#C9A84C] transition-colors duration-300"
                        style={{ fontFamily: "var(--font-inter)" }}
                      />
                    </div>
                  ))}
                </div>

                {/* Service select */}
                <div>
                  <label
                    className="block text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Service Package
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] px-4 py-3 text-[#FAFAFA] text-sm outline-none focus:border-[#C9A84C] transition-colors duration-300 appearance-none"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    <option value="" className="bg-[#111]">Select a package...</option>
                    <option value="basic" className="bg-[#111]">Basic — $149+</option>
                    <option value="premium" className="bg-[#111]">Premium — $349+</option>
                    <option value="elite" className="bg-[#111]">Elite — $899+</option>
                    <option value="custom" className="bg-[#111]">Custom Quote</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    className="block text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Additional Notes
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Any specific concerns, preferred dates, or additional information..."
                    className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] px-4 py-3 text-[#FAFAFA] text-sm placeholder-[#555555] outline-none focus:border-[#C9A84C] transition-colors duration-300 resize-none"
                    style={{ fontFamily: "var(--font-inter)" }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-4 text-[10px] tracking-[0.25em] uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Request Booking
                </button>

                <p
                  className="text-center text-[10px] text-[#888888] tracking-wide"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  We&apos;ll confirm your appointment within 2 hours
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
    </section>
  );
}
