"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#0f0f0f] px-4 md:px-12 pt-20 md:pt-28 pb-16 md:pb-24"
    >
      <motion.div
        initial={{ opacity: 0.001, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.44, 0, 0.34, 0.98] }}
        className="w-full bg-[#d4ff00] text-[#0f0f0f] px-6 py-12 md:px-16 md:py-20 rounded-none"
        style={{ backgroundColor: "var(--accent-lime-p3, #d4ff00)" }}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left: Giant 3-Line CTA Headline */}
          <div className="lg:col-span-7 flex flex-col">
            <h2 className="type-section-h2 text-[#0f0f0f] leading-[0.95]">
              HAVE A
              <br />
              PROJECT
              <br />
              IN MIND?
            </h2>
          </div>

          {/* Right: Intro Copy on Top + 371px Full-Bordered Form Below */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-[371px] flex flex-col gap-8">
              <p className="type-body-md text-[#0f0f0f]">
                Feel free to reach out and inquire about your next website or
                ask a question. Fill out the form with a short description of
                your project, target stack, and approximate timeline.
              </p>

              {submitted ? (
                <div className="w-full border border-[#0f0f0f] p-6 flex flex-col gap-4 rounded-none">
                  <p className="type-eyebrow text-[#0f0f0f]">
                    INQUIRY RECEIVED
                  </p>
                  <h3 className="type-price text-[#0f0f0f]">
                    WE&apos;LL REPLY WITHIN 24 HOURS
                  </h3>
                  <p className="type-body-md text-[#0f0f0f]/85">
                    Our engineering lead will review your brief and send
                    calendar slots for a discovery call.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full h-[56px] bg-[#0f0f0f] text-[#dbdbd7] hover:bg-[#1f1f1f] transition-colors type-nav-label rounded-none cursor-pointer"
                  >
                    SEND ANOTHER
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="w-full flex flex-col items-end gap-5"
                >
                  <label className="w-full flex flex-col gap-1.5">
                    <span className="type-eyebrow text-[#0f0f0f]">NAME</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Smith"
                      className="w-full h-[48px] p-3 bg-transparent border border-[#0f0f0f] focus:border-[#0f0f0f] focus:bg-[#0f0f0f]/5 outline-none rounded-none type-input text-[#0f0f0f] placeholder:text-[#0f0f0f]/55 transition-colors"
                    />
                  </label>

                  <label className="w-full flex flex-col gap-1.5">
                    <span className="type-eyebrow text-[#0f0f0f]">COMPANY</span>
                    <input
                      type="text"
                      name="company"
                      required
                      placeholder="Acme Labs"
                      className="w-full h-[48px] p-3 bg-transparent border border-[#0f0f0f] focus:border-[#0f0f0f] focus:bg-[#0f0f0f]/5 outline-none rounded-none type-input text-[#0f0f0f] placeholder:text-[#0f0f0f]/55 transition-colors"
                    />
                  </label>

                  <label className="w-full flex flex-col gap-1.5">
                    <span className="type-eyebrow text-[#0f0f0f]">EMAIL</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@acmelabs.com"
                      className="w-full h-[48px] p-3 bg-transparent border border-[#0f0f0f] focus:border-[#0f0f0f] focus:bg-[#0f0f0f]/5 outline-none rounded-none type-input text-[#0f0f0f] placeholder:text-[#0f0f0f]/55 transition-colors"
                    />
                  </label>

                  <label className="w-full flex flex-col gap-1.5">
                    <span className="type-eyebrow text-[#0f0f0f]">MESSAGE</span>
                    <textarea
                      name="message"
                      required
                      placeholder="Hi there, we're looking to build..."
                      className="w-full h-[100px] p-3 bg-transparent border border-[#0f0f0f] focus:border-[#0f0f0f] focus:bg-[#0f0f0f]/5 outline-none rounded-none resize-none type-input text-[#0f0f0f] placeholder:text-[#0f0f0f]/55 transition-colors"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full h-[56px] pt-[10px] pb-[13px] bg-[#0f0f0f] text-[#dbdbd7] hover:bg-[#1f1f1f] hover:text-[#d4ff00] transition-colors flex items-center justify-center rounded-none cursor-pointer"
                  >
                    <span className="type-nav-label">BOOK A CALL</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
