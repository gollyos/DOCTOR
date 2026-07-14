"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MoveHorizontal, MapPin } from "lucide-react";

// ─── BEFORE / AFTER TREATMENT DATA ────────────────────────────────────────────
const treatments = [
  {
    id: 1,
    title: "Weight Management",
    category: "Lifestyle",
    duration: "3 Months Program",
    doctor: "Dr. Arjun Mehta",
    before: {
      label: "Before Treatment",
      img: "https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?w=700&q=80&fit=crop",
    },
    after: {
      label: "After Treatment",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80&fit=crop",
    },
  },
  {
    id: 2,
    title: "Cardiac Rehabilitation",
    category: "Cardiology",
    duration: "6 Months Program",
    doctor: "Dr. Arjun Mehta",
    before: {
      label: "Before Treatment",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&q=80&fit=crop",
    },
    after: {
      label: "After Treatment",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80&fit=crop",
    },
  },
  {
    id: 3,
    title: "Diabetes Management",
    category: "Endocrinology",
    duration: "4 Months Program",
    doctor: "Dr. Arjun Mehta",
    before: {
      label: "Before Treatment",
      img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&q=80&fit=crop",
    },
    after: {
      label: "After Treatment",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&q=80&fit=crop",
    },
  },
  {
    id: 4,
    title: "Skin & Derma Care",
    category: "Dermatology",
    duration: "2 Months Program",
    doctor: "Dr. Arjun Mehta",
    before: {
      label: "Before Treatment",
      img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=700&q=80&fit=crop",
    },
    after: {
      label: "After Treatment",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&q=80&fit=crop",
    },
  },
  {
    id: 5,
    title: "Stress & Wellness",
    category: "General",
    duration: "8 Weeks Program",
    doctor: "Dr. Arjun Mehta",
    before: {
      label: "Before Treatment",
      img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=700&q=80&fit=crop",
    },
    after: {
      label: "After Treatment",
      img: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=700&q=80&fit=crop",
    },
  },
];

// ─── CLINIC GALLERY DATA ───────────────────────────────────────────────────────
const clinicPhotos = [
  {
    id: 1,
    label: "Clinic Exterior",
    icon: "🏥",
    img: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&q=80&fit=crop",
    span: "col-span-2",
  },
  {
    id: 2,
    label: "Waiting Area",
    icon: "🪑",
    img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80&fit=crop",
    span: "col-span-1",
  },
  {
    id: 3,
    label: "Doctor's Cabin",
    icon: "🩺",
    img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&q=80&fit=crop",
    span: "col-span-1",
  },
  {
    id: 4,
    label: "Reception Area",
    icon: "💁",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80&fit=crop",
    span: "col-span-1",
  },
  {
    id: 5,
    label: "OPD Room",
    icon: "🏨",
    img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80&fit=crop",
    span: "col-span-1",
  },
  {
    id: 6,
    label: "Diagnostic Lab",
    icon: "🔬",
    img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80&fit=crop",
    span: "col-span-1",
  },
];

// ─── BEFORE/AFTER SLIDER CARD ──────────────────────────────────────────────────
function BeforeAfterCard({ treatment }: { treatment: (typeof treatments)[0] }) {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0–100
  const [isDragging, setIsDragging] = useState(false);
  const [hinted, setHinted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Animate hint on mount
  useEffect(() => {
    const t1 = setTimeout(() => setHinted(true), 800);
    const t2 = setTimeout(() => setHinted(false), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const updatePos = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => updatePos(e.clientX);
    const onUp = () => setIsDragging(false);
    const onTouchMove = (e: TouchEvent) => updatePos(e.touches[0].clientX);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [isDragging, updatePos]);

  const categoryColors: Record<string, string> = {
    Lifestyle: "bg-emerald-100 text-emerald-600",
    Cardiology: "bg-red-100 text-red-500",
    Endocrinology: "bg-orange-100 text-orange-500",
    Dermatology: "bg-purple-100 text-purple-500",
    General: "bg-[#0D9488]/10 text-[#0D9488]",
  };

  return (
    <motion.div
      className="flex-shrink-0 w-[320px] md:w-[380px] rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-white"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* ── Slider Image Area ── */}
      <div
        ref={containerRef}
        className="relative h-64 cursor-ew-resize select-none overflow-hidden"
        onMouseDown={onMouseDown}
        onTouchStart={(e) => { setIsDragging(true); updatePos(e.touches[0].clientX); }}
      >
        {/* BEFORE image — full width underneath */}
        <div className="absolute inset-0">
          <Image
            src={treatment.before.img}
            alt={`Before — ${treatment.title}`}
            fill
            className="object-cover"
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Before label */}
          <div className="absolute top-3 left-3 bg-black/60 text-white text-xs font-bold px-2.5 py-1 rounded-full tracking-wider">
            BEFORE
          </div>
        </div>

        {/* AFTER image — clipped by slider */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <Image
            src={treatment.after.img}
            alt={`After — ${treatment.title}`}
            fill
            className="object-cover"
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* After label — only visible when slider is past midpoint */}
          {sliderPos > 30 && (
            <div className="absolute top-3 right-3 bg-[#0D9488]/80 text-white text-xs font-bold px-2.5 py-1 rounded-full tracking-wider">
              AFTER
            </div>
          )}
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        />

        {/* Drag Handle */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center cursor-ew-resize border-2 border-[#0D9488]"
          style={{ left: `${sliderPos}%` }}
          animate={hinted ? { x: [0, 18, -18, 0] } : { x: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          whileHover={{ scale: 1.15 }}
        >
          <MoveHorizontal className="w-4 h-4 text-[#0D9488]" />
        </motion.div>

        {/* "Slide" hint text — shows when not dragging */}
        {!isDragging && sliderPos === 50 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap pointer-events-none z-30">
            ← Slide to reveal →
          </div>
        )}
      </div>

      {/* ── Card Info ── */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3
              className="font-bold text-[#1A1A2E] text-lg leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {treatment.title}
            </h3>
            <p className="text-[#64748B] text-xs mt-0.5">{treatment.duration}</p>
          </div>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
              categoryColors[treatment.category] ?? "bg-gray-100 text-gray-500"
            }`}
          >
            {treatment.category}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-[#64748B]">
          <span className="w-4 h-4 rounded-full bg-[#0D9488]/10 flex items-center justify-center text-[#0D9488] font-bold">✓</span>
          Supervised by {treatment.doctor}
        </div>
      </div>
    </motion.div>
  );
}

// ─── MAIN GALLERY COMPONENT ────────────────────────────────────────────────────
export default function Gallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [lightbox, setLightbox] = useState<string | null>(null);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
    return () => el.removeEventListener("scroll", updateScrollState);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -400 : 400, behavior: "smooth" });
  };

  return (
    <section id="gallery" className="bg-white py-20">

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 1 — HAPPY TREATMENT (Before/After Slider)
      ════════════════════════════════════════════════════════════════════ */}
      <div className="mb-20">
        {/* Header */}
        <motion.div
          className="text-center mb-10 px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            Real Results · Real People
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Happy <span className="text-[#0D9488]">Treatment</span> ✨
          </h2>
          <p className="text-[#64748B] mt-3 max-w-lg mx-auto">
            Drag the slider left &amp; right to see the transformation — real patients, real results.
          </p>

          {/* Animated hint */}
          <motion.div
            className="inline-flex items-center gap-2 mt-4 text-sm text-[#0D9488] font-medium bg-[#0D9488]/10 px-4 py-2 rounded-full"
            animate={{ x: [0, 6, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <MoveHorizontal className="w-4 h-4" />
            Slide the handle to reveal
          </motion.div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className={`absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border border-gray-100 transition-opacity ${
              canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronLeft className="w-5 h-5 text-[#0D9488]" />
          </button>

          {/* Scrollable track */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto px-8 md:px-16 pb-4 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {treatments.map((t) => (
              <BeforeAfterCard key={t.id} treatment={t} />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className={`absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border border-gray-100 transition-opacity ${
              canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronRight className="w-5 h-5 text-[#0D9488]" />
          </button>

          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-4 w-12 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-white to-transparent z-10" />
        </div>

        {/* Scroll dots */}
        <div className="flex justify-center gap-2 mt-4">
          {treatments.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const el = scrollRef.current;
                if (!el) return;
                el.scrollTo({ left: i * 406, behavior: "smooth" });
              }}
              className="w-2 h-2 rounded-full bg-[#0D9488]/30 hover:bg-[#0D9488] transition-colors"
            />
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 2 — OUR CLINIC GALLERY
      ════════════════════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4A574] text-sm font-semibold uppercase tracking-widest">
            Take a Tour
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our <span className="text-[#0D9488]">Clinic</span>
          </h2>
          <p className="text-[#64748B] mt-3 max-w-md mx-auto">
            A glimpse inside Mehta SuperSpeciality Clinic — clean, modern, and patient-first.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {clinicPhotos.map((photo, i) => (
            <motion.div
              key={photo.id}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                i === 0 ? "md:col-span-2 row-span-1" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "16/7" : "4/3" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              onClick={() => setLightbox(photo.img)}
            >
              <Image
                src={photo.img}
                alt={photo.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                unoptimized
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{photo.icon}</span>
                  <span
                    className="text-white font-bold text-base"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {photo.label}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <MapPin className="w-3 h-3 text-[#D4A574]" />
                  <span className="text-white/70 text-xs">Mehta SuperSpeciality Clinic, Vadodara</span>
                </div>
              </div>

              {/* Gold top accent on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: "linear-gradient(90deg, #D4A574, #B88646)" }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Lightbox ── */}
      {lightbox && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
        >
          <motion.div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl"
            style={{ aspectRatio: "16/9" }}
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={lightbox} alt="Clinic photo" fill className="object-cover" unoptimized />
          </motion.div>
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white text-xl transition-colors"
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
        </motion.div>
      )}
    </section>
  );
}
