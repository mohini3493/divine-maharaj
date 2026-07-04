"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import Mandala from "@/components/decorative/Mandala";
import { PILLARS } from "@/lib/data";

export default function AboutTrust() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream-soft py-24 sm:py-32">
      <Mandala
        size={700}
        color="#D62828"
        className="pointer-events-none absolute -left-40 top-0 opacity-[0.05]"
        spin="slow"
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About the Trust"
          eyebrowHi="परिचय"
          title="A Sanctuary of Light,"
          titleAccent="Wisdom & Seva"
          subtitle="Shri Hari Dham Sanatan Trust is a devotional family dedicated to preserving and sharing the eternal flame of Sanatan Dharma."
        />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="relative mx-auto w-full max-w-md">
              <Mandala
                size={560}
                color="#F4C430"
                spin="slower"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-20"
              />
              <span className="absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full bg-gold/30 blur-3xl animate-glow-pulse" />

              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-4 border-cream-soft shadow-2xl shadow-maroon/25"
              >
                <Image
                  src="/images/about-1.jpg"
                  alt="Mahamandaleshwar Vinayanand Giri Ji in satsang"
                  fill
                  sizes="(max-width: 1024px) 380px, 440px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/55 via-transparent to-transparent" />
                <p className="absolute inset-x-0 bottom-4 text-center font-sanskrit text-base text-gold-soft">
                  शांति एवं भक्ति का धाम
                </p>
              </motion.div>

              <div className="mt-5 grid grid-cols-[1.3fr_1fr] gap-5">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border-4 border-cream-soft shadow-xl shadow-maroon/20"
                >
                  <Image
                    src="/images/about-2.jpg"
                    alt="Mahamandaleshwar Vinayanand Giri Ji in blessing"
                    fill
                    sizes="(max-width: 1024px) 220px, 260px"
                    className="object-cover"
                  />
                </motion.div>

                <div className="flex flex-col items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-saffron to-temple-red px-3 py-4 text-center shadow-xl shadow-saffron/20">
                  <p className="font-display text-3xl font-bold text-white">15+</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase leading-tight tracking-wide text-cream-soft/90">
                    Years of Seva &amp; Sadhana
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15} className="flex flex-col gap-6">
            <p className="font-sanskrit text-lg text-saffron">
              &ldquo;सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः&rdquo;
            </p>
            <p className="text-base leading-relaxed text-ink-soft">
              Rooted in Prayagraj — the sangam of faith — we serve devotees worldwide through
              pravachan, satsang, and gatherings. Our mission is to illuminate hearts and uplift
              communities under the divine grace of Shri Hari, guided by the timeless practice of
              bhakti.
            </p>
            <p className="text-base leading-relaxed text-ink-soft">
              From daily aarti and katha to large-scale yagna and humanitarian seva, every
              initiative of the trust flows from a single devotion — living dharma, not merely
              speaking of it.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {PILLARS.map((pillar, i) => (
                <ScrollReveal key={pillar.title} delay={0.1 * i}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="group flex flex-col gap-3 rounded-2xl border border-maroon/10 bg-white/70 p-5 shadow-sm shadow-maroon/5 backdrop-blur-sm transition-colors hover:border-saffron/40"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-saffron-pale to-gold-soft text-maroon transition-transform group-hover:scale-110">
                        <pillar.icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="font-sanskrit text-lg text-maroon">{pillar.titleHi}</span>
                    </div>
                    <p className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                      {pillar.title}
                    </p>
                    <p className="text-xs leading-relaxed text-ink-soft">{pillar.desc}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
