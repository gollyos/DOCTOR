"use client";

import { motion } from "framer-motion";
import { Phone, Calendar, Star, Users, Award, Shield } from "lucide-react";
import Image from "next/image";
import AnimatedCounter from "./AnimatedCounter";
import { DOCTOR, CLINIC } from "@/lib/data";

const floatingCards = [
  {
    icon: "🚑",
    label: "24/7 Emergency",
    color: "from-red-500/20 to-red-600/10",
    border: "border-red-400/30",
    delay: 0,
    x: "right-4",
    y: "top-24",
  },
  {
    icon: "📋",
    label: "Online Reports",
    color: "from-blue-500/20 to-blue-600/10",
    border: "border-blue-400/30",
    delay: 1,
    x: "right-20",
    y: "bottom-32",
  },
  {
    icon: "💳",
    label: "Insurance Accepted",
    color: "from-emerald-500/20 to-emerald-600/10",
    border: "border-emerald-400/30",
    delay: 0.5,
    x: "-left-4",
    y: "bottom-20",
  },
];

const stats = [
  { value: 15, suffix: "+", label: "Years Exp.", icon: Award },
  { value: 10000, suffix: "+", label: "Patients", icon: Users },
  { value: 4.9, suffix: "★", label: "Google Rating", icon: Star, decimals: 1 },
];

export default function Hero() {
  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0D9488 0%, #0F766E 50%, #1A1A2E 100%)",
      }}
    >
      {/* Medical cross pattern overlay */}
      <div className="absolute inset-0 medical-pattern opacity-30 pointer-events-none" />

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#D4A574]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            {/* LEFT — 60% */}
            <div className="lg:col-span-3 space-y-8">
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span>👨‍⚕️</span>
                <span className="text-white">Trusted Since {DOCTOR.established}</span>
              </motion.div>

              {/* H1 */}
              <motion.h1
                className="text-4xl md:text-5xl xl:text-6xl font-bold text-white leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                Your Health,{" "}
                <span className="text-[#D4A574]">Our Priority</span>
                <br />
                Expert Care in Vadodara
              </motion.h1>

              {/* Subtext */}
              <motion.p
                className="text-white/75 text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <strong className="text-white">{DOCTOR.name}</strong> —{" "}
                {DOCTOR.qualifications} &nbsp;|&nbsp; {DOCTOR.experience} Years Experience
                &nbsp;|&nbsp; {DOCTOR.patients} Happy Patients
              </motion.p>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {stats.map(({ value, suffix, label, icon: Icon, decimals }) => (
                  <div
                    key={label}
                    className="glass rounded-2xl p-4 text-center"
                  >
                    <Icon className="w-5 h-5 text-[#D4A574] mx-auto mb-1" />
                    <div className="text-2xl md:text-3xl font-bold text-white">
                      <AnimatedCounter
                        target={value}
                        suffix={suffix}
                        decimals={decimals}
                      />
                    </div>
                    <div className="text-white/60 text-xs mt-0.5">{label}</div>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.button
                  onClick={scrollToBooking}
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-xl"
                  style={{
                    background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)",
                    boxShadow: "0 8px 32px rgba(212,165,116,0.4)",
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </motion.button>
                <motion.a
                  href={`tel:${DOCTOR.phone}`}
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg border-2 border-white/30 text-white hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone className="w-5 h-5" />
                  {DOCTOR.phone}
                </motion.a>
              </motion.div>
            </div>

            {/* RIGHT — 40% */}
            <div className="lg:col-span-2 flex justify-center relative">
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {/* Doctor image circle */}
                <div
                  className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-[#D4A574]/50 shadow-2xl"
                  style={{ boxShadow: "0 0 60px rgba(212,165,116,0.2), 0 20px 60px rgba(0,0,0,0.3)" }}
                >
                  <Image
                    src="/images/doctor.jpg"
                    alt={DOCTOR.name}
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Overlay gradient at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0F766E]/60 to-transparent" />
                </div>

                {/* Floating Cards */}
                <motion.div
                  className="absolute -right-4 top-8 glass rounded-xl px-3 py-2 flex items-center gap-2 border border-white/20 shadow-lg"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="text-xl">🚑</span>
                  <span className="text-white text-xs font-medium whitespace-nowrap">24/7 Emergency</span>
                </motion.div>

                <motion.div
                  className="absolute -left-6 top-1/2 glass rounded-xl px-3 py-2 flex items-center gap-2 border border-white/20 shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                >
                  <span className="text-xl">📋</span>
                  <span className="text-white text-xs font-medium whitespace-nowrap">Online Reports</span>
                </motion.div>

                <motion.div
                  className="absolute -right-2 bottom-12 glass rounded-xl px-3 py-2 flex items-center gap-2 border border-white/20 shadow-lg"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                >
                  <span className="text-xl">💳</span>
                  <span className="text-white text-xs font-medium whitespace-nowrap">Insurance Accepted</span>
                </motion.div>

                {/* Decorative rings */}
                <div className="absolute inset-0 rounded-full border border-white/10 scale-110 pointer-events-none" />
                <div className="absolute inset-0 rounded-full border border-white/5 scale-125 pointer-events-none" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="relative z-10 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 80L60 72C120 64 240 48 360 40C480 32 600 32 720 38C840 44 960 56 1080 60C1200 64 1320 60 1380 58L1440 56V80H0Z" fill="#F8FAFC" />
        </svg>
      </div>
    </section>
  );
}
