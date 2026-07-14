"use client";

import { motion, type Variants } from "framer-motion";
import {
  Stethoscope, Heart, Microscope, Activity, Ambulance, Pill,
} from "lucide-react";
import { SERVICES } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Stethoscope, Heart, Microscope, Activity, Ambulance, Pill,
};

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Services() {
  return (
    <section id="services" className="bg-[#F8FAFC] py-20 px-4">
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
            What We Offer
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our <span className="text-[#0D9488]">Medical Services</span>
          </h2>
          <p className="text-[#64748B] mt-4 max-w-xl mx-auto text-lg">
            Comprehensive healthcare solutions under one roof, delivered with precision and compassion.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Stethoscope;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 50px rgba(13,148,136,0.15)",
                }}
                className="group relative bg-white rounded-2xl p-7 shadow-card border border-gray-100 cursor-pointer overflow-hidden transition-shadow duration-300"
              >
                {/* Gold top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: "linear-gradient(90deg, #D4A574, #B88646)" }}
                />

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[#0D9488]/10 flex items-center justify-center mb-5 group-hover:bg-[#D4A574]/10 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-[#0D9488] group-hover:text-[#D4A574] transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3
                  className="text-xl font-bold text-[#1A1A2E] mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#64748B] text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Price + Duration */}
                <div className="flex items-center justify-between">
                  <span className="text-[#0D9488] font-bold text-lg">{service.price}</span>
                  <span className="text-[#64748B] text-xs bg-gray-100 rounded-full px-3 py-1">
                    ⏱ {service.duration}
                  </span>
                </div>

                {/* Hover background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0D9488]/0 to-[#D4A574]/0 group-hover:from-[#0D9488]/3 group-hover:to-[#D4A574]/3 transition-all duration-500 pointer-events-none rounded-2xl" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          className="mt-12 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative"
          style={{
            background: "linear-gradient(135deg, #0D9488 0%, #0F766E 60%, #1A1A2E 100%)",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 medical-pattern opacity-20 pointer-events-none" />
          <div className="relative z-10">
            <div className="text-white/70 text-sm font-medium mb-1">🎯 Limited Time Offer</div>
            <h3
              className="text-2xl md:text-3xl font-bold text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              First Consultation Just{" "}
              <span className="text-[#D4A574]">₹499</span>
            </h3>
            <p className="text-white/70 mt-1">
              Book online and save on your first visit with Dr. Arjun Mehta.
            </p>
          </div>
          <motion.button
            onClick={() =>
              document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })
            }
            className="relative z-10 flex-shrink-0 px-8 py-4 rounded-2xl font-bold text-[#1A1A2E] text-lg shadow-xl"
            style={{
              background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)",
              boxShadow: "0 8px 32px rgba(212,165,116,0.4)",
            }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Claim Offer →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
