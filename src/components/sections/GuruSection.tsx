"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa6";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import Mandala from "@/components/decorative/Mandala";
import { PRAVACHAN_VIDEOS, SOCIALS } from "@/lib/data";

const SOCIAL_STATS = [
  { icon: FaInstagram, label: "Instagram", count: "120K+", href: SOCIALS.instagram, color: "from-[#f58529] via-[#dd2a7b] to-[#8134af]" },
  { icon: FaYoutube, label: "YouTube", count: "85K+", href: SOCIALS.youtube, color: "from-[#ff0000] to-[#d62828]" },
  { icon: FaFacebookF, label: "Facebook", count: "60K+", href: SOCIALS.facebook, color: "from-[#1877f2] to-[#0e4fa8]" },
];

export default function GuruSection() {
  return (
    <section
      id="guru"
      className="relative overflow-hidden bg-gradient-to-b from-maroon-deep via-black to-maroon-deep py-24 text-cream-soft sm:py-32"
    >
      <Mandala size={800} color="#F4C430" className="pointer-events-none absolute -right-52 top-1/2 -translate-y-1/2 opacity-[0.08]" spin="slower" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(244,196,48,0.1),_transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Spiritual Leadership"
          eyebrowHi="गुरु"
          title="Mahamandaleshwar"
          titleAccent="Vinayanand Giri Ji"
          subtitle="A luminous voice of Sanatan Dharma — guiding seekers across the globe through pravachan, bhajan and selfless seva."
          light
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <ScrollReveal direction="left">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <span className="absolute inset-0 -z-10 scale-105 rounded-[2rem] bg-gold/25 blur-3xl" />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-maroon-deep to-black shadow-2xl shadow-black/40 ring-1 ring-gold/25">
                <Image
                  src="/images/guru-2.jpg"
                  alt="Mahamandaleshwar Vinayanand Giri Ji"
                  fill
                  sizes="(max-width: 1024px) 400px, 480px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_55%,_rgba(74,16,21,0.55)_100%)]" />
              </div>
              <div className="absolute inset-x-4 -bottom-5 flex items-center justify-center rounded-2xl glass-panel-dark px-5 py-3">
                <span className="text-sm font-semibold text-gold-soft">Shri Hari Dham Sanatan Trust</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-8">
            <ScrollReveal direction="right" className="grid gap-4 sm:grid-cols-3">
              {SOCIAL_STATS.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="group flex flex-col items-center gap-3 rounded-2xl glass-panel-dark p-5 text-center transition-shadow hover:shadow-[0_0_30px_rgba(244,196,48,0.25)]"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${s.color} text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-6`}
                  >
                    <s.icon className="h-6 w-6" />
                  </span>
                  <p className="font-display text-xl font-bold text-gold-soft">{s.count}</p>
                  <p className="text-xs uppercase tracking-wide text-cream-soft/70">{s.label} Followers</p>
                </motion.a>
              ))}
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.15}>
              <p className="text-base leading-relaxed text-cream-soft/85">
                Revered across India and beyond, Vinayanand Giri Ji has devoted his life to the
                revival of Sanatan Dharma — carrying forward the sacred lineage of Baba Seva
                Samiti, Gonthi, Belsara through pravachan, bhajan and heartfelt seva to humanity.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.25}>
              <div className="grid gap-4 sm:grid-cols-3">
                {PRAVACHAN_VIDEOS.map((videoId) => (
                  <div
                    key={videoId}
                    className="aspect-video overflow-hidden rounded-xl shadow-lg shadow-black/30 ring-1 ring-gold/20"
                  >
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title="Pravachan video"
                      className="h-full w-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
