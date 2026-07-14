"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const total = TESTIMONIALS.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(next, 4000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, current]);

  // Show 3 cards on desktop
  const getVisibleIndices = () => {
    return [
      (current - 1 + total) % total,
      current,
      (current + 1) % total,
    ];
  };

  return (
    <section id="testimonials" className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            Patient Stories
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our <span className="text-[#0D9488]">Patients Say</span>
          </h2>

          {/* Google rating badge */}
          <div className="inline-flex items-center gap-3 mt-6 bg-[#F8FAFC] rounded-2xl px-6 py-3 border border-gray-100 shadow-card">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="font-bold text-[#1A1A2E] text-lg">4.9</span>
            <span className="text-[#64748B] text-sm">Based on 500+ Google Reviews</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
            {getVisibleIndices().map((idx, pos) => {
              const testimonial = TESTIMONIALS[idx];
              const isCenter = pos === 1;

              return (
                <motion.div
                  key={`${idx}-${pos}`}
                  className={`relative bg-white rounded-3xl p-7 border shadow-card transition-all duration-300 ${
                    isCenter
                      ? "border-[#0D9488]/30 shadow-teal scale-105 z-10"
                      : "border-gray-100 opacity-70 hidden md:block"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: isCenter ? 1 : 0.7, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Quote icon */}
                  <Quote className="w-8 h-8 text-[#D4A574] mb-4" />

                  {/* Review text */}
                  <p className="text-[#64748B] text-sm leading-relaxed mb-6 line-clamp-5">
                    {testimonial.text}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, #0D9488, #0F766E)" }}
                    >
                      {testimonial.avatar}
                    </div>

                    <div className="flex-1">
                      <div className="font-bold text-[#1A1A2E] text-sm">{testimonial.name}</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#D4A574] text-[#D4A574]" />
                        ))}
                        <span className="text-[#64748B] text-xs ml-1">{testimonial.date}</span>
                      </div>
                    </div>

                    {testimonial.verified && (
                      <span className="flex items-center gap-1 text-xs text-[#10B981] font-medium bg-[#10B981]/10 px-2 py-0.5 rounded-full flex-shrink-0">
                        ✅ Verified
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <motion.button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] hover:bg-[#0D9488] hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-6 bg-[#0D9488]" : "w-2 bg-gray-200"
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] hover:bg-[#0D9488] hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
