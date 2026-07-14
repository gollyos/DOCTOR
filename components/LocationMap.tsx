"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Navigation, PhoneCall } from "lucide-react";
import { DOCTOR, CLINIC } from "@/lib/data";

export default function LocationMap() {
  return (
    <section id="contact-map" className="bg-[#F8FAFC] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            Find Us
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Visit Our <span className="text-[#0D9488]">Clinic</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Map */}
          <motion.div
            className="lg:col-span-2 rounded-3xl overflow-hidden shadow-xl border border-gray-100"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <iframe
              src={CLINIC.mapsEmbed}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mehta SuperSpeciality Clinic Location"
              className="w-full"
            />
          </motion.div>

          {/* Address Card */}
          <motion.div
            className="bg-white rounded-3xl p-7 shadow-card border border-gray-100 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <h3
                className="text-xl font-bold text-[#1A1A2E] mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {CLINIC.name}
              </h3>
              <div className="w-12 h-0.5 bg-[#D4A574] rounded" />
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-[#0D9488] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A2E]">Address</div>
                  <div className="text-[#64748B] text-sm mt-0.5 leading-relaxed">{CLINIC.fullAddress}</div>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-[#0D9488] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A2E]">Phone</div>
                  <a href={`tel:${DOCTOR.phone}`} className="text-[#0D9488] text-sm hover:underline mt-0.5 block">
                    {DOCTOR.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-[#0D9488] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A2E]">Email</div>
                  <a href={`mailto:${DOCTOR.email}`} className="text-[#0D9488] text-sm hover:underline mt-0.5 block">
                    {DOCTOR.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-[#0D9488] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A2E]">Working Hours</div>
                  <div className="text-[#64748B] text-sm mt-1 space-y-1">
                    <div>{CLINIC.hours.weekdays}</div>
                    <div>{CLINIC.hours.sunday}</div>
                    <div className="text-[#EF4444] font-medium">{CLINIC.hours.emergency}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <motion.a
                href={`tel:${DOCTOR.phone}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#10B981] text-white font-semibold text-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <PhoneCall className="w-4 h-4" />
                Call Now
              </motion.a>
              <motion.a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.fullAddress)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0D9488] text-white font-semibold text-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
