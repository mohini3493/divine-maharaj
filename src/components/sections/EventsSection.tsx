"use client";

import { motion } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { EVENTS, EventItem } from "@/lib/data";
import { useCountdown } from "@/lib/useCountdown";

function CountdownBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg bg-maroon-deep/5 px-2.5 py-1.5">
      <span className="font-display text-base font-bold text-maroon tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[9px] uppercase tracking-wide text-ink-soft">{label}</span>
    </div>
  );
}

function EventCard({ event, i }: { event: EventItem; i: number }) {
  const { d, h, m } = useCountdown(event.date);

  return (
    <ScrollReveal delay={i * 0.1}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/10 bg-white/80 p-6 shadow-sm shadow-maroon/5 backdrop-blur-sm transition-shadow hover:shadow-xl hover:shadow-saffron/10"
      >
        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-saffron-pale to-gold-soft opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />

        <div className="mb-5 flex items-start justify-between">
          <span className="rounded-full bg-gradient-to-r from-saffron to-temple-red px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            {event.tag}
          </span>
          <div className="text-right leading-none">
            <p className="font-display text-2xl font-bold text-maroon">{event.day}</p>
            <p className="text-[10px] uppercase tracking-wide text-saffron">{event.month} {event.year}</p>
          </div>
        </div>

        <h3 className="font-display text-lg font-semibold text-ink">{event.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-soft">
          <MapPin className="h-3.5 w-3.5 text-saffron" /> {event.location}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <CountdownBlock value={d} label="Days" />
          <CountdownBlock value={h} label="Hrs" />
          <CountdownBlock value={m} label="Min" />
        </div>

        <button className="mt-6 flex items-center justify-center gap-2 rounded-full border border-saffron/40 py-2.5 text-xs font-semibold text-saffron transition-colors hover:bg-saffron hover:text-white">
          <CalendarPlus className="h-4 w-4" /> Add to Calendar
        </button>
      </motion.div>
    </ScrollReveal>
  );
}

export default function EventsSection() {
  return (
    <section id="events" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Sacred Calendar"
          eyebrowHi="उत्सव"
          title="Upcoming Events &"
          titleAccent="Pravachan"
          subtitle="Join us in bhajan, katha and yagna — celebrations of devotion and divine grace."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EVENTS.map((event, i) => (
            <EventCard key={event.title} event={event} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
