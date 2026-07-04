"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Mandala from "@/components/decorative/Mandala";
import QrPattern from "@/components/decorative/QrPattern";
import FloatingParticles from "@/components/decorative/FloatingParticles";
import { SITE } from "@/lib/data";

const AMOUNTS = ["₹501", "₹1,100", "₹2,100"];

export default function DonationSection() {
  const [amount, setAmount] = useState(AMOUNTS[1]);

  return (
    <section
      id="donate"
      className="relative overflow-hidden bg-gradient-to-br from-maroon via-maroon-deep to-black py-24 text-cream-soft sm:py-32"
    >
      <FloatingParticles />
      <Mandala size={750} color="#F4C430" className="pointer-events-none absolute -bottom-40 -left-32 opacity-[0.07]" spin="slow" />
      <Mandala size={550} color="#FF6B00" className="pointer-events-none absolute -top-24 -right-24 opacity-[0.08]" spin="slower" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <ScrollReveal className="flex flex-col items-center">
          <span className="mb-3 font-sanskrit text-lg text-gold-soft">दानं ददाति भूतानां सुखं शान्तिं च शाश्वतीम्</span>
          <h2 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            Offer Your <span className="text-gradient-gold">Seva</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream-soft/75 sm:text-base">
            Your contribution lights the diya of seva — supporting annadaan, education, temple
            upkeep and the eternal flame of dharma.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="mt-12">
          <div className="mx-auto grid max-w-2xl gap-8 rounded-3xl glass-panel-dark p-6 sm:grid-cols-[auto_1fr] sm:p-8">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="relative mx-auto flex h-40 w-40 flex-col items-center justify-center gap-2 rounded-2xl bg-cream-soft p-4 shadow-lg"
            >
              <QrPattern className="h-24 w-24" />
              <span className="text-[9px] font-semibold uppercase tracking-wide text-maroon-deep">Scan to Donate</span>
            </motion.div>

            <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-wide text-cream-soft/60">UPI ID</p>
                <p className="font-display text-lg font-semibold text-gold-soft">{SITE.upi}</p>
              </div>

              <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                {AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setAmount(amt)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                      amount === amt
                        ? "border-gold bg-gold text-maroon-deep shadow-[0_0_20px_rgba(244,196,48,0.5)]"
                        : "border-cream-soft/25 text-cream-soft/80 hover:border-gold-soft"
                    }`}
                  >
                    {amt}
                  </button>
                ))}
              </div>

              <motion.a
                href="#donate"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold via-gold-soft to-gold px-6 py-3.5 text-sm font-bold text-maroon-deep shadow-lg shadow-gold/30 glow-gold sm:w-auto"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:animate-shimmer" />
                <Heart className="h-4 w-4" /> Donate {amount} Now
              </motion.a>

              <div className="flex items-center gap-2 text-[11px] text-cream-soft/60">
                <ShieldCheck className="h-4 w-4 text-gold-soft" /> Every offering is a blessing — 100% goes toward seva.
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="mt-8 flex items-center justify-center gap-2 text-xs text-cream-soft/60">
          <Sparkles className="h-4 w-4 text-gold-soft" />
          <span>Trusted by devotees across India &amp; abroad</span>
        </ScrollReveal>
      </div>
    </section>
  );
}
