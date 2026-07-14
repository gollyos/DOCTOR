"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="bg-white py-20 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            Common Questions
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Frequently Asked <span className="text-[#0D9488]">Questions</span>
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[#0D9488]/30 shadow-teal"
                    : "border-gray-100 shadow-card hover:border-[#0D9488]/20"
                }`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <button
                  onClick={() => toggle(i)}
                  className={`w-full flex items-center gap-4 px-6 py-5 text-left transition-colors ${
                    isOpen ? "bg-[#0D9488]/5" : "bg-white"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      isOpen ? "bg-[#0D9488] text-white" : "bg-[#0D9488]/10 text-[#0D9488]"
                    }`}
                  >
                    <HelpCircle className="w-4 h-4" />
                  </div>

                  <span
                    className={`flex-1 font-semibold text-sm md:text-base transition-colors ${
                      isOpen ? "text-[#0D9488]" : "text-[#1A1A2E]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex-shrink-0 transition-colors ${isOpen ? "text-[#0D9488]" : "text-[#64748B]"}`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      {/* Gold left border accent */}
                      <div className="mx-6 mb-5 pl-5 border-l-4 border-[#D4A574]">
                        <p className="text-[#64748B] text-sm leading-relaxed pt-1">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#64748B] text-sm mb-4">
            Still have questions? We&apos;re happy to help!
          </p>
          <motion.a
            href="https://wa.me/919426184860"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm"
            style={{ backgroundColor: "#25D366" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            💬 Chat on WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
