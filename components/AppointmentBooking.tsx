"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope, Heart, Activity, Microscope, Check, ChevronLeft, ChevronRight,
  User, CheckCircle2, Clock, Calendar,
} from "lucide-react";
import { BOOKING_SERVICES, DOCTORS, TIME_SLOTS, UNAVAILABLE_SLOTS } from "@/lib/data";
import { formatDate, generateConfirmationCode, isDateAvailable, isPastDate } from "@/lib/utils";
import AppointmentCalendar from "./Calendar";
import SuccessModal from "./SuccessModal";
import Image from "next/image";

const iconMap: Record<string, React.ElementType> = {
  Stethoscope, Heart, Activity, Microscope,
};

const STEPS = ["Service", "Doctor", "Date & Time", "Details", "Confirm"];

interface BookingData {
  service: typeof BOOKING_SERVICES[0] | null;
  doctor: typeof DOCTORS[0] | null;
  date: Date | null;
  time: string | null;
  patient: {
    name: string;
    phone: string;
    email: string;
    age: string;
    gender: string;
    symptoms: string;
    agree: boolean;
  };
}

export default function AppointmentBooking() {
  const [step, setStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmCode, setConfirmCode] = useState("");
  const [booking, setBooking] = useState<BookingData>({
    service: null,
    doctor: null,
    date: null,
    time: null,
    patient: {
      name: "", phone: "", email: "", age: "", gender: "", symptoms: "", agree: false,
    },
  });

  const canProceed = [
    !!booking.service,
    !!booking.doctor,
    !!booking.date && !!booking.time,
    booking.patient.name.trim().length > 1 &&
      booking.patient.phone.length >= 10 &&
      booking.patient.agree,
    true,
  ];

  const handleConfirm = () => {
    const code = generateConfirmationCode();
    setConfirmCode(code);
    setShowSuccess(true);
  };

  const timeSlotGroups = [
    { label: "Morning", icon: "🌅", slots: TIME_SLOTS.morning },
    { label: "Afternoon", icon: "☀️", slots: TIME_SLOTS.afternoon },
    { label: "Evening", icon: "🌆", slots: TIME_SLOTS.evening },
  ];

  return (
    <section id="booking" className="bg-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            Easy Online Booking
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Book Your <span className="text-[#0D9488]">Appointment</span>
          </h2>
          <p className="text-[#64748B] mt-4 max-w-lg mx-auto">
            Schedule your visit in under 2 minutes. Instant confirmation on WhatsApp.
          </p>
        </motion.div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-10 px-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <motion.div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 ${
                    i < step
                      ? "bg-[#0D9488] border-[#0D9488] text-white"
                      : i === step
                      ? "bg-white border-[#0D9488] text-[#0D9488] shadow-teal"
                      : "bg-white border-gray-200 text-gray-400"
                  }`}
                  whileHover={{ scale: 1.1 }}
                >
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </motion.div>
                <span
                  className={`hidden sm:block mt-1 text-xs font-medium ${
                    i <= step ? "text-[#0D9488]" : "text-gray-400"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 mb-4 sm:mb-5 transition-all duration-300 ${
                    i < step ? "bg-[#0D9488]" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-[#F8FAFC] rounded-3xl p-6 md:p-10 min-h-64 border border-gray-100 shadow-card">
          <AnimatePresence mode="wait">
            {/* STEP 1: Service */}
            {step === 0 && (
              <motion.div
                key="step-service"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Select Service Type
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BOOKING_SERVICES.map((svc) => {
                    const Icon = iconMap[svc.icon] || Stethoscope;
                    const selected = booking.service?.id === svc.id;
                    return (
                      <motion.button
                        key={svc.id}
                        onClick={() => setBooking((b) => ({ ...b, service: svc }))}
                        className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 bg-white ${
                          selected
                            ? "border-[#0D9488] shadow-teal bg-[#0D9488]/5"
                            : "border-gray-200 hover:border-[#0D9488]/40"
                        }`}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              selected ? "bg-[#0D9488]" : "bg-[#0D9488]/10"
                            }`}
                          >
                            <Icon className={`w-6 h-6 ${selected ? "text-white" : "text-[#0D9488]"}`} />
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-[#1A1A2E]">{svc.title}</div>
                            <div className="text-[#64748B] text-xs mt-0.5">{svc.description}</div>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-[#0D9488] font-bold">{svc.price}</span>
                              <span className="text-[#64748B] text-xs">⏱ {svc.duration}</span>
                            </div>
                          </div>
                          {selected && (
                            <CheckCircle2 className="w-5 h-5 text-[#0D9488] flex-shrink-0" />
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2: Doctor */}
            {step === 1 && (
              <motion.div
                key="step-doctor"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Choose Your Doctor
                </h3>
                <div className="space-y-4">
                  {DOCTORS.map((doc) => {
                    const selected = booking.doctor?.id === doc.id;
                    return (
                      <motion.button
                        key={doc.id}
                        onClick={() => doc.available && setBooking((b) => ({ ...b, doctor: doc }))}
                        disabled={!doc.available}
                        className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 bg-white ${
                          selected
                            ? "border-[#D4A574] shadow-gold bg-[#D4A574]/5"
                            : doc.available
                            ? "border-gray-200 hover:border-[#0D9488]/40"
                            : "border-gray-100 opacity-60 cursor-not-allowed"
                        }`}
                        whileHover={doc.available ? { y: -2 } : {}}
                        whileTap={doc.available ? { scale: 0.98 } : {}}
                      >
                        <div className="flex items-center gap-4">
                          {/* Avatar */}
                          <div className="w-14 h-14 rounded-full overflow-hidden bg-[#0D9488]/10 flex-shrink-0 border-2 border-[#0D9488]/20">
                            {doc.image ? (
                              <Image src={doc.image} alt={doc.name} width={56} height={56} className="object-cover w-full h-full" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#0D9488] font-bold text-lg">
                                {doc.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-[#1A1A2E]">{doc.name}</div>
                            <div className="text-[#64748B] text-xs mt-0.5">{doc.specialty}</div>
                            <div className="flex items-center gap-3 mt-2 flex-wrap">
                              <span className="text-xs text-[#64748B]">🏆 {doc.experience} Exp.</span>
                              {doc.available ? (
                                <span className="inline-flex items-center gap-1 text-xs bg-[#10B981]/10 text-[#10B981] px-2 py-0.5 rounded-full font-medium">
                                  <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full" />
                                  {doc.slots} slots today
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-xs bg-orange-100 text-orange-500 px-2 py-0.5 rounded-full font-medium">
                                  Next: {doc.nextAvailable}
                                </span>
                              )}
                            </div>
                          </div>

                          {selected && (
                            <CheckCircle2 className="w-5 h-5 text-[#D4A574] flex-shrink-0" />
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 3: Date & Time */}
            {step === 2 && (
              <motion.div
                key="step-datetime"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Pick a Date &amp; Time
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Calendar */}
                  <AppointmentCalendar
                    selected={booking.date}
                    onSelect={(date) => setBooking((b) => ({ ...b, date, time: null }))}
                  />

                  {/* Time Slots */}
                  <div>
                    {booking.date ? (
                      <div className="space-y-5">
                        {timeSlotGroups.map(({ label, icon, slots }) => (
                          <div key={label}>
                            <div className="text-sm font-semibold text-[#64748B] mb-2">
                              {icon} {label}
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              {slots.map((slot) => {
                                const unavailable = UNAVAILABLE_SLOTS.includes(slot);
                                const selected = booking.time === slot;
                                return (
                                  <motion.button
                                    key={slot}
                                    disabled={unavailable}
                                    onClick={() => !unavailable && setBooking((b) => ({ ...b, time: slot }))}
                                    className={`py-2 px-1 rounded-xl text-xs font-medium border transition-all ${
                                      selected
                                        ? "bg-[#D4A574] border-[#D4A574] text-white shadow-gold"
                                        : unavailable
                                        ? "bg-gray-100 border-gray-100 text-gray-300 line-through cursor-not-allowed"
                                        : "bg-white border-[#0D9488]/20 text-[#0D9488] hover:bg-[#0D9488] hover:text-white hover:border-[#0D9488]"
                                    }`}
                                    whileHover={!unavailable && !selected ? { scale: 1.05 } : {}}
                                    whileTap={!unavailable ? { scale: 0.95 } : {}}
                                  >
                                    {slot}
                                  </motion.button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-center text-[#64748B]">
                          <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-200" />
                          <p className="text-sm">Select a date to see available time slots</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Patient Details */}
            {step === 3 && (
              <motion.div
                key="step-details"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Patient Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={booking.patient.name}
                      onChange={(e) => setBooking((b) => ({ ...b, patient: { ...b.patient, name: e.target.value } }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Phone Number *</label>
                    <div className="flex">
                      <span className="px-3 py-3 rounded-l-xl border border-r-0 border-gray-200 bg-gray-50 text-[#64748B] text-sm">+91</span>
                      <input
                        type="tel"
                        placeholder="9876543210"
                        value={booking.patient.phone}
                        onChange={(e) => setBooking((b) => ({ ...b, patient: { ...b.patient, phone: e.target.value.replace(/\D/, "").slice(0, 10) } }))}
                        className="flex-1 px-4 py-3 rounded-r-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={booking.patient.email}
                      onChange={(e) => setBooking((b) => ({ ...b, patient: { ...b.patient, email: e.target.value } }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Age</label>
                    <input
                      type="number"
                      placeholder="e.g. 35"
                      min="1" max="120"
                      value={booking.patient.age}
                      onChange={(e) => setBooking((b) => ({ ...b, patient: { ...b.patient, age: e.target.value } }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Gender</label>
                    <select
                      value={booking.patient.gender}
                      onChange={(e) => setBooking((b) => ({ ...b, patient: { ...b.patient, gender: e.target.value } }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] transition-all"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5">
                      Brief Symptoms / Reason for Visit <span className="text-[#64748B] font-normal">(optional)</span>
                    </label>
                    <textarea
                      placeholder="Describe your symptoms or reason for visit..."
                      rows={3}
                      value={booking.patient.symptoms}
                      onChange={(e) => setBooking((b) => ({ ...b, patient: { ...b.patient, symptoms: e.target.value } }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 bg-white text-[#1A1A2E] placeholder-gray-400 transition-all resize-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={booking.patient.agree}
                        onChange={(e) => setBooking((b) => ({ ...b, patient: { ...b.patient, agree: e.target.checked } }))}
                        className="mt-0.5 w-4 h-4 accent-[#0D9488] rounded"
                      />
                      <span className="text-sm text-[#64748B]">
                        I agree to the clinic&apos;s{" "}
                        <span className="text-[#0D9488] underline cursor-pointer">privacy policy</span>{" "}
                        and consent to the processing of my medical information for appointment purposes. *
                      </span>
                    </label>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 5: Confirm */}
            {step === 4 && (
              <motion.div
                key="step-confirm"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Review &amp; Confirm
                </h3>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
                  {/* Summary header */}
                  <div
                    className="px-6 py-4"
                    style={{ background: "linear-gradient(135deg, #0D9488, #0F766E)" }}
                  >
                    <div className="text-white font-semibold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Appointment Summary
                    </div>
                  </div>

                  <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { icon: Stethoscope, label: "Service", value: booking.service?.title, sub: booking.service?.price },
                      { icon: User, label: "Doctor", value: booking.doctor?.name, sub: booking.doctor?.specialty },
                      { icon: Calendar, label: "Date", value: booking.date ? formatDate(booking.date) : "-" },
                      { icon: Clock, label: "Time", value: booking.time || "-" },
                      { icon: User, label: "Patient", value: booking.patient.name, sub: `+91 ${booking.patient.phone}` },
                    ].map(({ icon: Icon, label, value, sub }) => (
                      <div key={label} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#0D9488]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-[#0D9488]" />
                        </div>
                        <div>
                          <div className="text-xs text-[#64748B] font-medium">{label}</div>
                          <div className="font-semibold text-[#1A1A2E] text-sm mt-0.5">{value}</div>
                          {sub && <div className="text-xs text-[#64748B]">{sub}</div>}
                        </div>
                      </div>
                    ))}

                    <div className="sm:col-span-2 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <div className="text-sm text-[#64748B]">Consultation Fee</div>
                        <div className="text-2xl font-bold text-[#0D9488]" style={{ fontFamily: "'Playfair Display', serif" }}>
                          {booking.service?.price}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-[#64748B]">Payment at clinic</div>
                        <div className="text-sm text-[#10B981] font-medium mt-0.5">Cash / Card / UPI</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-[#10B981]/10 rounded-xl text-sm text-[#10B981] font-medium text-center">
                  📲 Confirmation will be sent to your WhatsApp
                </div>

                <motion.button
                  onClick={handleConfirm}
                  className="mt-6 w-full py-4 rounded-2xl text-white font-bold text-lg shadow-xl"
                  style={{
                    background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)",
                    boxShadow: "0 8px 32px rgba(212,165,116,0.4)",
                  }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ✅ Confirm Appointment
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          {step < 4 && (
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
              <motion.button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  step === 0
                    ? "text-gray-300 cursor-not-allowed"
                    : "text-[#64748B] hover:text-[#1A1A2E] hover:bg-gray-100"
                }`}
                whileHover={step > 0 ? { x: -2 } : {}}
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </motion.button>

              <motion.button
                onClick={() => canProceed[step] && setStep((s) => Math.min(4, s + 1))}
                disabled={!canProceed[step]}
                className={`flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold transition-all ${
                  canProceed[step]
                    ? "text-white shadow-teal"
                    : "text-white/50 cursor-not-allowed"
                }`}
                style={{
                  background: canProceed[step]
                    ? "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)"
                    : "#CBD5E1",
                }}
                whileHover={canProceed[step] ? { scale: 1.03, y: -1 } : {}}
                whileTap={canProceed[step] ? { scale: 0.97 } : {}}
              >
                {step === 3 ? "Review Booking" : "Continue"}
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          )}
        </div>

        {/* Info Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
          {[
            { icon: "🕒", title: "24/7 Emergency Support", desc: "Round-the-clock emergency assistance" },
            { icon: "📋", title: "Digital Prescriptions", desc: "Instant prescriptions via WhatsApp" },
            { icon: "🏠", title: "Home Visit Available", desc: "Medical care delivered to your door" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="bg-white rounded-2xl p-5 shadow-card border border-gray-100 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="font-bold text-[#1A1A2E] text-sm">{item.title}</div>
              <div className="text-[#64748B] text-xs mt-1">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <SuccessModal
            code={confirmCode}
            booking={booking}
            onClose={() => {
              setShowSuccess(false);
              setStep(0);
              setBooking({
                service: null, doctor: null, date: null, time: null,
                patient: { name: "", phone: "", email: "", age: "", gender: "", symptoms: "", agree: false },
              });
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
