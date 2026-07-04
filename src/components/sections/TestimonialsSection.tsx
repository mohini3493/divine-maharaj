"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";

export default function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync initial slide index once carousel mounts
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(id);
  }, [emblaApi]);

  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Voices of Devotees"
          eyebrowHi="अनुभव"
          title="Blessings"
          titleAccent="Shared"
        />

        <ScrollReveal delay={0.15} className="relative mt-14">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="min-w-0 flex-[0_0_100%] px-2">
                  <motion.div
                    animate={{ opacity: selected === i ? 1 : 0.4, scale: selected === i ? 1 : 0.96 }}
                    transition={{ duration: 0.5 }}
                    className="relative mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-maroon/10 bg-white/80 p-8 text-center shadow-lg shadow-maroon/5 backdrop-blur-sm sm:p-10"
                  >
                    <Quote className="mb-4 h-9 w-9 text-saffron/40" />
                    <p className="font-display text-lg leading-relaxed text-ink sm:text-xl">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-6 flex flex-col items-center gap-1">
                      <span className="h-px w-10 bg-gradient-to-r from-saffron to-temple-red" />
                      <p className="font-semibold text-maroon">{t.name}</p>
                      <p className="text-xs text-ink-soft">{t.role}</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/15 text-maroon transition-colors hover:bg-saffron hover:text-white hover:border-saffron"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-2 rounded-full transition-all ${
                    selected === i ? "w-6 bg-gradient-to-r from-saffron to-temple-red" : "w-2 bg-maroon/15"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/15 text-maroon transition-colors hover:bg-saffron hover:text-white hover:border-saffron"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
