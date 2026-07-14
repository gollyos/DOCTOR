"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { DOCTOR, CLINIC } from "@/lib/data";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", message: "" });
    }, 5000);
  };

  const quickInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: DOCTOR.phone,
      href: `tel:${DOCTOR.phone}`,
      color: "text-[#10B981]",
      bg: "bg-[#10B981]/10",
    },
    {
      icon: MapPin,
      label: "Address",
      value: CLINIC.fullAddress,
      href: "#",
      color: "text-[#0D9488]",
      bg: "bg-[#0D9488]/10",
    },
    {
      icon: Mail,
      label: "Email",
      value: DOCTOR.email,
      href: `mailto:${DOCTOR.email}`,
      color: "text-[#D4A574]",
      bg: "bg-[#D4A574]/10",
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon–Sat 9–8, Sun 10–2",
      href: "#",
      color: "text-purple-500",
      bg: "bg-purple-100",
    },
  ];

  return (
    <section id="contact" className="bg-[#F8FAFC] py-20 px-4">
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
            Get in Touch
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Contact <span className="text-[#0D9488]">Us</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-card border border-gray-100">
              <h3
                className="text-xl font-bold text-[#1A1A2E] mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Send a Message
              </h3>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-[#10B981]/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-[#10B981]" />
                    </div>
                    <h4 className="font-bold text-[#1A1A2E] text-lg">Message Sent!</h4>
                    <p className="text-[#64748B] text-sm mt-2">
                      We&apos;ll get back to you within 2 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Phone Number *</label>
                      <div className="flex">
                        <span className="px-3 py-3 rounded-l-xl border border-r-0 border-gray-200 bg-gray-50 text-[#64748B] text-sm">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          placeholder="9876543210"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              phone: e.target.value.replace(/\D/, "").slice(0, 10),
                            }))
                          }
                          className="flex-1 px-4 py-3 rounded-r-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Message *</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="How can we help you?"
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all resize-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-bold text-sm shadow-gold disabled:opacity-70"
                      style={{ background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)" }}
                      whileHover={!loading ? { scale: 1.02 } : {}}
                      whileTap={!loading ? { scale: 0.98 } : {}}
                    >
                      {loading ? (
                        <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
                        </svg>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Quick info */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6">
              <h3
                className="text-2xl font-bold text-[#1A1A2E]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                We&apos;re Here for You
              </h3>
              <p className="text-[#64748B] mt-2">
                Reach out via phone, WhatsApp, or fill out the contact form. We respond within 2 hours.
              </p>
            </div>

            {quickInfo.map((info) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-card border border-gray-100 group"
                  whileHover={{ x: 4 }}
                >
                  <div className={`w-12 h-12 rounded-2xl ${info.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${info.color}`} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wide">{info.label}</div>
                    <div className={`font-semibold text-sm mt-0.5 group-hover:${info.color} transition-colors text-[#1A1A2E]`}>
                      {info.value}
                    </div>
                  </div>
                </motion.a>
              );
            })}

            {/* WhatsApp CTA */}
            <motion.a
              href={`https://wa.me/919426184860?text=Hi%20Dr.%20Arjun%20Mehta%20-%20I%20have%20a%20query`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-white font-bold shadow-lg mt-2"
              style={{ backgroundColor: "#25D366" }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Chat on WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
