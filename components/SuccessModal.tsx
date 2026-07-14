"use client";

import { motion } from "framer-motion";
import { X, CheckCircle, Calendar, Phone, MessageCircle } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { DOCTOR, CLINIC } from "@/lib/data";

interface SuccessModalProps {
  code: string;
  booking: {
    service: { title: string; price: string } | null;
    doctor: { name: string } | null;
    date: Date | null;
    time: string | null;
    patient: { name: string; phone: string };
  };
  onClose: () => void;
}

export default function SuccessModal({ code, booking, onClose }: SuccessModalProps) {
  const whatsappMsg = encodeURIComponent(
    `Your appointment with ${DOCTOR.name} is confirmed for ${
      booking.date ? formatDate(booking.date) : ""
    } at ${booking.time}.\n\nConfirmation: ${code}\nLocation: ${CLINIC.fullAddress}\n\nCall us for any changes: ${DOCTOR.phone}`
  );

  const addToCalendar = () => {
    if (!booking.date || !booking.time) return;
    const dateStr = booking.date.toISOString().split("T")[0].replace(/-/g, "");
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      `Appointment with ${DOCTOR.name}`
    )}&dates=${dateStr}/${dateStr}&details=${encodeURIComponent(
      `Booking code: ${code}\n${CLINIC.fullAddress}`
    )}`;
    window.open(url, "_blank");
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-[#1A1A2E]/70 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      {/* Modal Card */}
      <motion.div
        className="relative z-10 bg-white rounded-3xl p-8 md:p-10 max-w-md w-full shadow-2xl overflow-hidden"
        initial={{ scale: 0.8, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-[#64748B] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Success Icon */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
        >
          <div className="w-20 h-20 rounded-full bg-[#10B981]/15 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-[#10B981]" />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2
            className="text-2xl font-bold text-[#1A1A2E]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Appointment Booked! 🎉
          </h2>
          <p className="text-[#64748B] mt-2 text-sm">
            Your appointment has been confirmed. We&apos;ll send a reminder to your WhatsApp.
          </p>
        </motion.div>

        {/* Confirmation code */}
        <motion.div
          className="bg-[#F8FAFC] rounded-2xl p-4 text-center mb-6 border border-gray-100"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
        >
          <div className="text-xs text-[#64748B] font-medium uppercase tracking-wider mb-1">Confirmation Number</div>
          <div
            className="text-2xl font-bold text-[#0D9488] tracking-wider"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {code}
          </div>
        </motion.div>

        {/* Booking details */}
        <motion.div
          className="space-y-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {[
            ["👤", "Patient", booking.patient.name],
            ["🏥", "Service", booking.service?.title ?? "-"],
            ["👨‍⚕️", "Doctor", booking.doctor?.name ?? "-"],
            ["📅", "Date", booking.date ? formatDate(booking.date) : "-"],
            ["🕒", "Time", booking.time ?? "-"],
            ["💰", "Fee", booking.service?.price ?? "-"],
          ].map(([emoji, label, value]) => (
            <div key={label} className="flex justify-between text-sm">
              <span className="text-[#64748B]">{emoji} {label}</span>
              <span className="font-medium text-[#1A1A2E]">{value}</span>
            </div>
          ))}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <motion.button
            onClick={addToCalendar}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-[#0D9488] text-[#0D9488] font-semibold hover:bg-[#0D9488]/5 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Calendar className="w-4 h-4" />
            Add to Calendar
          </motion.button>

          <motion.a
            href={`https://wa.me/${DOCTOR.phoneRaw}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold"
            style={{ backgroundColor: "#25D366" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-4 h-4" />
            Open WhatsApp
          </motion.a>

          <div className="text-center text-sm text-[#64748B]">
            Need help?{" "}
            <a
              href={`tel:${DOCTOR.phone}`}
              className="text-[#0D9488] font-medium underline"
            >
              Call {DOCTOR.phone}
            </a>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
