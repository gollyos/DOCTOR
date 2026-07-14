"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Star, CreditCard } from "lucide-react";

const badges = [
  {
    icon: ShieldCheck,
    title: "ISO Certified Clinic",
    subtitle: "International Quality Standards",
    emoji: "🏥",
    color: "text-[#0D9488]",
    bg: "bg-[#0D9488]/10",
  },
  {
    icon: Star,
    title: "4.9 Google Rating",
    subtitle: "500+ Verified Reviews",
    emoji: "⭐",
    color: "text-[#D4A574]",
    bg: "bg-[#D4A574]/10",
  },
  {
    icon: CreditCard,
    title: "All Insurance Accepted",
    subtitle: "Star, ICICI, Bajaj & More",
    emoji: "💳",
    color: "text-[#10B981]",
    bg: "bg-[#10B981]/10",
  },
];

export default function TrustBadges() {
  return (
    <section className="bg-[#F8FAFC] py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {badges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.1)" }}
              >
                <div className={`w-14 h-14 rounded-2xl ${badge.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-7 h-7 ${badge.color}`} />
                </div>
                <div>
                  <div className="font-semibold text-[#1A1A2E] text-base">{badge.title}</div>
                  <div className="text-[#64748B] text-sm mt-0.5">{badge.subtitle}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
