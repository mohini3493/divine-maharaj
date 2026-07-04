"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Newspaper, X, ZoomIn } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { NEWS } from "@/lib/data";

export default function NewsGrid() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {NEWS.map((item, i) => (
          <ScrollReveal key={item.image} delay={(i % 3) * 0.08}>
            <motion.button
              onClick={() => setActive(i)}
              whileHover={{ y: -6 }}
              className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-maroon/10 bg-white/80 text-left shadow-sm shadow-maroon/5 transition-shadow hover:shadow-xl hover:shadow-saffron/10"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-deep">
                <Image
                  src={item.image}
                  alt={item.headline}
                  fill
                  sizes="(max-width: 1024px) 400px, 420px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-maroon-deep/0 opacity-0 transition-all duration-300 group-hover:bg-maroon-deep/40 group-hover:opacity-100">
                  <ZoomIn className="h-8 w-8 text-cream-soft" />
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-saffron">
                  <Newspaper className="h-3.5 w-3.5" /> {item.source}
                </span>
                <p className="font-display text-sm font-semibold leading-snug text-ink">{item.headline}</p>
              </div>
            </motion.button>
          </ScrollReveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-maroon-deep/85 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-cream-soft shadow-2xl"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute -top-4 -right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream-soft text-maroon shadow-lg transition-transform hover:scale-110"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="overflow-y-auto">
                <div className="relative w-full">
                  <Image
                    src={NEWS[active].image}
                    alt={NEWS[active].headline}
                    width={900}
                    height={1200}
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1 border-t border-maroon/10 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-saffron">
                    {NEWS[active].source}
                  </span>
                  <p className="font-display text-base font-semibold text-ink">{NEWS[active].headline}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
