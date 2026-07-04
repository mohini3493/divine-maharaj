"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Heart, CalendarHeart, PlayCircle } from "lucide-react";
import Mandala from "@/components/decorative/Mandala";
import FloatingParticles from "@/components/decorative/FloatingParticles";
import { SITE } from "@/lib/data";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-cream-soft via-cream to-saffron-pale"
    >
      {/* Layered background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,152,56,0.25),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(214,40,40,0.12),_transparent_55%)]" />
        <Mandala
          size={900}
          spin="slower"
          color="#FF6B00"
          className="absolute -right-40 top-1/2 -translate-y-1/2 opacity-[0.09] lg:right-0"
        />
      </motion.div>

      <FloatingParticles />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pt-28 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-24"
      >
        {/* Text column */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mb-3 font-sanskrit text-lg text-saffron sm:text-xl"
          >
            ॐ श्री हरये नमः
          </motion.p>

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-maroon"
          >
            <span className="h-px w-8 bg-gradient-to-r from-saffron to-transparent" />
            Mahamandaleshwar
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-6xl"
          >
            <span className="text-gradient-saffron">Vinayanand</span> Giri Ji
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            Spiritual guide of {SITE.name} — {SITE.tagline.toLowerCase()}, a sacred sanctuary for
            satsang, seva, and inner awakening.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="#donate"
              className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-saffron to-temple-red px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-saffron/30 transition-transform hover:scale-105"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-shimmer" />
              <Heart className="h-4 w-4" /> Donate Now
            </a>
            <a
              href="#events"
              className="flex items-center gap-2 rounded-full border border-maroon/20 bg-white/70 px-7 py-3.5 text-sm font-semibold text-maroon backdrop-blur-sm transition-all hover:border-saffron hover:bg-white"
            >
              <CalendarHeart className="h-4 w-4" /> Join Events
            </a>
            <a
              href="#guru"
              className="flex items-center gap-2 rounded-full border border-maroon/20 bg-white/70 px-7 py-3.5 text-sm font-semibold text-maroon backdrop-blur-sm transition-all hover:border-saffron hover:bg-white"
            >
              <PlayCircle className="h-4 w-4" /> Watch Pravachan
            </a>
          </motion.div>
        </div>

        {/* Portrait column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-sm justify-center lg:max-w-none"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative w-full max-w-[340px]"
          >
            {/* Glow aura */}
            <span className="absolute inset-0 -z-10 scale-105 rounded-[3rem] bg-gradient-to-br from-saffron/40 via-gold/40 to-temple-red/30 blur-3xl animate-glow-pulse" />

            {/* Rotating halo ring */}
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
              className="absolute -inset-4 -z-10 rounded-t-[9999px] rounded-b-[3.5rem] border border-dashed border-gold/50"
            />
            <motion.span
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 34, ease: "linear" }}
              className="absolute -inset-8 -z-10 rounded-t-[9999px] rounded-b-[4rem] border border-saffron/20"
            />

            {/* Portrait frame */}
            <div className="relative overflow-hidden rounded-t-[9999px] rounded-b-[3rem] bg-gradient-to-b from-gold via-saffron to-temple-red p-[5px] shadow-2xl shadow-maroon/30">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[9999px] rounded-b-[2.8rem] bg-gradient-to-b from-maroon-deep to-black">
                <Image
                  src="/images/guru.jpg"
                  alt="Mahamandaleshwar Vinayanand Giri Ji"
                  fill
                  priority
                  sizes="(max-width: 1024px) 340px, 400px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_55%,_rgba(74,16,21,0.55)_100%)]" />
              </div>
            </div>

            {/* Caption plate */}
            <div className="absolute inset-x-6 -bottom-5 flex flex-col items-center gap-0.5 rounded-2xl glass-panel-dark px-4 py-2.5 text-center">
              <p className="font-sanskrit text-sm text-gold-soft">महामंडलेश्वर</p>
              <p className="font-display text-base font-semibold text-cream-soft">विनयानन्द गिरी जी</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-saffron"
      >
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-soft">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
