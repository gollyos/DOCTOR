"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Stethoscope, ChevronRight } from "lucide-react";
import Image from "next/image";
import { DOCTOR } from "@/lib/data";

const qualifications = [
  { degree: "MBBS", institution: "Baroda Medical College", icon: GraduationCap },
  { degree: "MD (Medicine)", institution: "Gujarat University", icon: GraduationCap },
  { degree: "Fellowship in Cardiology", institution: "AIIMS, New Delhi", icon: Award },
];

const certifications = [
  { icon: "🏆", label: "Fellow of the Indian College of Physicians" },
  { icon: "❤️", label: "Certified Cardiac Rehabilitation Specialist" },
  { icon: "🩺", label: "Advanced Life Support Certified" },
];

export default function About() {
  return (
    <section id="about" className="bg-[#F8FAFC] section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            About the Doctor
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Dedicated to Your Health{" "}
            <span className="text-[#0D9488]">&amp; Wellbeing</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT — Doctor Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              {/* Gold decorative border */}
              <div className="absolute -inset-3 rounded-3xl border-2 border-[#D4A574]/40 z-0" />
              <div className="absolute -inset-1.5 rounded-2xl border border-[#D4A574]/20 z-0" />

              <motion.div
                className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="aspect-[3/4] relative bg-gradient-to-br from-[#0D9488]/10 to-[#1A1A2E]/5">
                  <Image
                    src="/images/doctor.jpg"
                    alt={`${DOCTOR.name} — ${DOCTOR.qualifications}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </motion.div>

              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 z-20 border border-gray-100"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring" }}
              >
                <div
                  className="text-3xl font-bold text-[#0D9488]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {DOCTOR.experience}
                </div>
                <div className="text-xs text-[#64748B] font-medium">Years of<br />Excellence</div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT — Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Label */}
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 max-w-8 bg-[#D4A574]" />
              <span className="text-[#D4A574] text-xs font-semibold uppercase tracking-widest">
                About {DOCTOR.name}
              </span>
            </div>

            <p className="text-[#64748B] text-lg leading-relaxed">
              With over <strong className="text-[#1A1A2E]">{DOCTOR.experience} years</strong> of dedicated medical practice in Vadodara,{" "}
              <strong className="text-[#1A1A2E]">{DOCTOR.name}</strong> is a trusted name in General Medicine and Cardiology. He combines
              clinical excellence with genuine compassion, ensuring every patient receives personalized and holistic care.
            </p>

            <p className="text-[#64748B] leading-relaxed">
              Trained at India&apos;s premier institutions, Dr. Mehta stays at the forefront of medical science through
              continuous education and research. His clinic is equipped with state-of-the-art diagnostic technology,
              ensuring accurate and timely care.
            </p>

            {/* Qualifications */}
            <div>
              <h3 className="font-bold text-[#1A1A2E] text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#0D9488]" />
                Qualifications
              </h3>
              <div className="space-y-3">
                {qualifications.map((q) => {
                  const Icon = q.icon;
                  return (
                    <motion.div
                      key={q.degree}
                      className="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100 shadow-sm"
                      whileHover={{ x: 4 }}
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0D9488]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#0D9488]" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#1A1A2E] text-sm">{q.degree}</div>
                        <div className="text-[#64748B] text-xs">{q.institution}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-bold text-[#1A1A2E] text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D4A574]" />
                Certifications
              </h3>
              <div className="flex flex-col gap-2">
                {certifications.map((cert) => (
                  <motion.div
                    key={cert.label}
                    className="flex items-center gap-3 text-sm text-[#64748B]"
                    whileHover={{ x: 4 }}
                  >
                    <span className="text-base flex-shrink-0">{cert.icon}</span>
                    {cert.label}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.button
              onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 text-[#0D9488] font-semibold hover:gap-3 transition-all"
              whileHover={{ x: 4 }}
            >
              Book a Consultation
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
