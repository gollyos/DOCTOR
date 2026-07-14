"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const tourItems = [
  {
    src: "/images/clinic-waiting.jpg",
    alt: "Modern waiting area",
    caption: "Modern Waiting Area",
    description: "Comfortable, air-conditioned space with minimal wait times",
  },
  {
    src: "/images/clinic-theatre.jpg",
    alt: "Sterile operation theatre",
    caption: "Sterile Operation Theatre",
    description: "ISO-certified, fully equipped surgical suite",
  },
  {
    src: "/images/clinic-lab.jpg",
    alt: "Advanced diagnostic lab",
    caption: "Advanced Diagnostic Lab",
    description: "In-house lab with 50+ tests and same-day results",
  },
];

export default function ClinicTour() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            Our Facility
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Take a Tour of{" "}
            <span className="text-[#0D9488]">Our Clinic</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tourItems.map((item, i) => (
            <motion.div
              key={item.caption}
              className="group relative rounded-2xl overflow-hidden shadow-card cursor-pointer"
              style={{ aspectRatio: "4/3" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Default overlay — always visible bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/80 via-transparent to-transparent" />

              {/* Caption always visible */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transition-all duration-300">
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.caption}
                </h3>
                {/* Description reveals on hover */}
                <p className="text-white/0 group-hover:text-white/80 text-sm mt-1 transition-all duration-300 leading-relaxed h-0 group-hover:h-auto overflow-hidden">
                  {item.description}
                </p>
              </div>

              {/* Gold top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, #D4A574, #B88646)" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
