"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { DOCTOR, CLINIC } from "@/lib/data";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => handleNav("#hero")}
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0D9488] to-[#0F766E] flex items-center justify-center shadow-lg">
                <span className="text-white text-sm font-bold">M</span>
              </div>
              <div>
                <div
                  className={`font-bold text-lg leading-tight transition-colors duration-300 ${
                    scrolled ? "text-[#1A1A2E]" : "text-white"
                  }`}
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {DOCTOR.name}
                </div>
                <div
                  className={`text-xs transition-colors duration-300 ${
                    scrolled ? "text-[#0D9488]" : "text-[#D4A574]"
                  }`}
                >
                  {CLINIC.name}
                </div>
              </div>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-[#D4A574] ${
                    scrolled ? "text-[#1A1A2E]" : "text-white/90"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${DOCTOR.phone}`}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  scrolled ? "text-[#0D9488]" : "text-white/80 hover:text-white"
                }`}
              >
                <Phone className="w-4 h-4" />
                {DOCTOR.phone}
              </a>
              <motion.button
                onClick={() => handleNav("#booking")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)",
                }}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <button
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-[#1A1A2E]" : "text-white"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#1A1A2E]/95 backdrop-blur-lg flex flex-col pt-24 px-6"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-white text-2xl font-medium text-left hover:text-[#D4A574] transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>
            <div className="mt-10 flex flex-col gap-4">
              <a
                href={`tel:${DOCTOR.phone}`}
                className="flex items-center justify-center gap-2 py-4 rounded-xl border border-white/20 text-white font-medium text-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <motion.button
                onClick={() => handleNav("#booking")}
                className="py-4 rounded-xl text-white font-semibold text-lg"
                style={{ background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)" }}
                whileTap={{ scale: 0.95 }}
              >
                📅 Book Appointment
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
