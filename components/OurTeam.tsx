"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GraduationCap, Award, Star, ChevronDown, ChevronUp, Calendar, Stethoscope } from "lucide-react";

// ─── TEAM DATA ────────────────────────────────────────────────────────────────
const team = [
  {
    id: "arjun",
    name: "Dr. Arjun Mehta",
    role: "Founder & Chief Physician",
    image: "/images/doctor.jpg",
    experience: "15+ Years",
    patients: "10,000+",
    rating: "4.9★",
    badge: "Head of Clinic",
    badgeColor: "bg-[#D4A574] text-white",
    specialties: [
      "General Medicine",
      "Cardiology",
      "Preventive Healthcare",
      "Critical Care",
    ],
    education: [
      {
        degree: "MBBS",
        institution: "Baroda Medical College",
        year: "2003",
        icon: "🎓",
      },
      {
        degree: "MD — Internal Medicine",
        institution: "Gujarat University",
        year: "2007",
        icon: "🏥",
      },
      {
        degree: "Fellowship in Cardiology",
        institution: "AIIMS, New Delhi",
        year: "2009",
        icon: "❤️",
      },
      {
        degree: "Advanced Life Support Cert.",
        institution: "Indian Resuscitation Council",
        year: "2010",
        icon: "🚑",
      },
    ],
    certifications: [
      "Fellow — Indian College of Physicians",
      "Certified Cardiac Rehab Specialist",
      "ALS Certified (IRC)",
    ],
    bio: "Dr. Arjun Mehta is a highly respected physician in Vadodara with over 15 years of clinical excellence. He combines deep diagnostic expertise with genuine patient care, making him the preferred choice for thousands of families across Gujarat.",
    highlight: true,
  },
  {
    id: "priya",
    name: "Dr. Priya Shah",
    role: "General Physician",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&fit=crop&crop=face",
    experience: "8 Years",
    patients: "4,500+",
    rating: "4.8★",
    badge: "Senior Doctor",
    badgeColor: "bg-[#0D9488] text-white",
    specialties: [
      "General Medicine",
      "Women's Health",
      "Pediatric Care",
      "Nutrition & Diet",
    ],
    education: [
      {
        degree: "MBBS",
        institution: "M.S. University, Baroda",
        year: "2010",
        icon: "🎓",
      },
      {
        degree: "DNB — Family Medicine",
        institution: "National Board of Examinations",
        year: "2014",
        icon: "🏥",
      },
      {
        degree: "Diploma in Child Health",
        institution: "Gujarat University",
        year: "2015",
        icon: "👶",
      },
    ],
    certifications: [
      "Diplomat — National Board (Family Medicine)",
      "Certified in Child Health (DCH)",
      "Nutrition & Lifestyle Medicine Cert.",
    ],
    bio: "Dr. Priya Shah brings a warm, compassionate approach to every consultation. Specializing in women's and children's health, she is known for her thorough diagnosis and clear communication with patients and families.",
    highlight: false,
  },
  {
    id: "rahul",
    name: "Dr. Rahul Desai",
    role: "Internal Medicine Specialist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&fit=crop&crop=face",
    experience: "10 Years",
    patients: "6,000+",
    rating: "4.8★",
    badge: "Specialist",
    badgeColor: "bg-purple-500 text-white",
    specialties: [
      "Internal Medicine",
      "Diabetes Management",
      "Hypertension",
      "Gastroenterology",
    ],
    education: [
      {
        degree: "MBBS",
        institution: "GCS Medical College, Ahmedabad",
        year: "2007",
        icon: "🎓",
      },
      {
        degree: "MD — Internal Medicine",
        institution: "Gujarat University",
        year: "2011",
        icon: "🏥",
      },
      {
        degree: "PG Dip. in Diabetology",
        institution: "Dr. Mohan's Diabetes Centre",
        year: "2013",
        icon: "💉",
      },
    ],
    certifications: [
      "MD — Internal Medicine (Gujarat University)",
      "PG Diploma in Diabetology",
      "Fellow — Diabetic Educator (RSSDI)",
    ],
    bio: "Dr. Rahul Desai is a meticulous internist with a decade of experience managing complex chronic conditions. His systematic approach and attention to detail make him particularly effective in managing diabetes, hypertension, and GI disorders.",
    highlight: false,
  },
  {
    id: "meera",
    name: "Dr. Meera Joshi",
    role: "Dermatologist",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&fit=crop&crop=face",
    experience: "6 Years",
    patients: "3,200+",
    rating: "4.9★",
    badge: "Specialist",
    badgeColor: "bg-pink-500 text-white",
    specialties: [
      "Clinical Dermatology",
      "Skin & Hair Disorders",
      "Cosmetology",
      "Laser Treatments",
    ],
    education: [
      {
        degree: "MBBS",
        institution: "GMERS Medical College, Gandhinagar",
        year: "2012",
        icon: "🎓",
      },
      {
        degree: "MD — Dermatology (DVL)",
        institution: "B.J. Medical College, Pune",
        year: "2016",
        icon: "🏥",
      },
      {
        degree: "Fellowship — Cosmetic Dermatology",
        institution: "IADVL",
        year: "2017",
        icon: "✨",
      },
    ],
    certifications: [
      "MD Dermatology, Venereology & Leprosy",
      "Fellow — Cosmetic Dermatology (IADVL)",
      "Certified Laser Specialist",
    ],
    bio: "Dr. Meera Joshi is our resident dermatologist with a special interest in cosmetic and clinical skin care. Her gentle approach and advanced knowledge of skin conditions have made her a favourite among patients of all age groups.",
    highlight: false,
  },
];

// ─── EDUCATION TIMELINE ──────────────────────────────────────────────────────
function EducationTimeline({ items }: { items: typeof team[0]["education"] }) {
  return (
    <div className="space-y-3 mt-4">
      {items.map((item, i) => (
        <div key={i} className="flex gap-3 items-start">
          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-[#0D9488]/10 flex items-center justify-center text-sm flex-shrink-0">
              {item.icon}
            </div>
            {i < items.length - 1 && (
              <div className="w-0.5 h-4 bg-[#0D9488]/20 mt-1" />
            )}
          </div>
          <div className="-mt-0.5">
            <div className="font-semibold text-[#1A1A2E] text-sm">{item.degree}</div>
            <div className="text-[#64748B] text-xs">{item.institution}</div>
            <div className="text-[#D4A574] text-xs font-medium mt-0.5">{item.year}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── DOCTOR CARD ─────────────────────────────────────────────────────────────
function DoctorCard({ doctor }: { doctor: typeof team[0] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className={`relative bg-white rounded-3xl overflow-hidden border shadow-card transition-shadow duration-300 ${
        doctor.highlight
          ? "border-[#D4A574]/40 shadow-gold"
          : "border-gray-100"
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(13,148,136,0.12)" }}
    >
      {/* Gold top accent for highlight card */}
      {doctor.highlight && (
        <div
          className="absolute top-0 left-0 right-0 h-1 z-10"
          style={{ background: "linear-gradient(90deg, #D4A574, #B88646)" }}
        />
      )}

      {/* Photo area */}
      <div className="relative h-64 bg-gradient-to-br from-[#0D9488]/5 to-[#1A1A2E]/5 overflow-hidden">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          className="object-cover object-top transition-transform duration-500 hover:scale-105"
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />

        {/* Badge */}
        <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${doctor.badgeColor}`}>
          {doctor.badge}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-6 -mt-2">
        {/* Stats row */}
        <div className="flex gap-3 mb-4">
          {[
            { val: doctor.experience, lbl: "Experience" },
            { val: doctor.patients, lbl: "Patients" },
            { val: doctor.rating, lbl: "Rating" },
          ].map((s) => (
            <div key={s.lbl} className="flex-1 text-center bg-[#F8FAFC] rounded-xl py-2">
              <div className="font-bold text-[#0D9488] text-sm">{s.val}</div>
              <div className="text-[#64748B] text-[10px]">{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Name + Role */}
        <h3
          className="text-xl font-bold text-[#1A1A2E] leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {doctor.name}
        </h3>
        <p className="text-[#0D9488] text-sm font-medium mt-0.5">{doctor.role}</p>

        {/* Bio */}
        <p className="text-[#64748B] text-sm mt-3 leading-relaxed line-clamp-3">
          {doctor.bio}
        </p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {doctor.specialties.map((sp) => (
            <span
              key={sp}
              className="text-[10px] font-semibold px-2 py-1 rounded-full bg-[#0D9488]/8 text-[#0D9488] border border-[#0D9488]/20"
            >
              {sp}
            </span>
          ))}
        </div>

        {/* Expand button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 w-full flex items-center justify-between text-sm font-semibold text-[#1A1A2E] bg-[#F8FAFC] hover:bg-[#0D9488]/5 transition-colors px-4 py-3 rounded-xl"
        >
          <span className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#0D9488]" />
            Education &amp; Certifications
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-[#64748B]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#64748B]" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-2">
                <EducationTimeline items={doctor.education} />

                {/* Certifications */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-4 h-4 text-[#D4A574]" />
                    <span className="text-xs font-bold text-[#1A1A2E] uppercase tracking-wide">
                      Certifications
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {doctor.certifications.map((cert) => (
                      <div key={cert} className="flex items-start gap-2 text-xs text-[#64748B]">
                        <span className="text-[#D4A574] mt-0.5 flex-shrink-0">✦</span>
                        {cert}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Book button */}
                <motion.button
                  onClick={() =>
                    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mt-5 w-full py-3 rounded-xl text-white text-sm font-bold"
                  style={{
                    background: "linear-gradient(135deg, #D4A574 0%, #B88646 100%)",
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  📅 Book with {doctor.name.split(" ")[1]}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function OurTeam() {
  return (
    <section id="team" className="bg-[#F8FAFC] py-20 px-4">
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
            Expert Medical Team
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Meet Our <span className="text-[#0D9488]">Doctors</span>
          </h2>
          <p className="text-[#64748B] mt-4 max-w-xl mx-auto text-lg">
            Highly qualified, experienced, and compassionate — our team is dedicated to your complete health &amp; wellbeing.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {[
              { icon: Stethoscope, text: "4 Specialist Doctors", color: "text-[#0D9488]", bg: "bg-[#0D9488]/10" },
              { icon: GraduationCap, text: "Premier Medical Colleges", color: "text-[#D4A574]", bg: "bg-[#D4A574]/10" },
              { icon: Star, text: "4.9★ Team Rating", color: "text-yellow-500", bg: "bg-yellow-100" },
              { icon: Calendar, text: "40+ Yrs Combined Experience", color: "text-purple-500", bg: "bg-purple-100" },
            ].map(({ icon: Icon, text, color, bg }) => (
              <div key={text} className={`flex items-center gap-2 px-4 py-2 rounded-full ${bg}`}>
                <Icon className={`w-4 h-4 ${color}`} />
                <span className={`text-sm font-semibold ${color}`}>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#64748B] mb-5">
            Want to know which doctor is best suited for your condition?
          </p>
          <motion.a
            href={`https://wa.me/919426184860?text=Hi%2C%20I%20want%20to%20know%20which%20doctor%20to%20consult`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-base shadow-lg"
            style={{ backgroundColor: "#25D366" }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Ask on WhatsApp — We&apos;ll Guide You
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
