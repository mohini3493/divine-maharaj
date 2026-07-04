import type { Metadata } from "next";
import { Download, Languages } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import ArtPanel from "@/components/decorative/ArtPanel";
import { EBOOKS } from "@/lib/data";

export const metadata: Metadata = {
  title: "E-books | Shri Hari Dham Sanatan Trust",
  description:
    "Free spiritual e-books and reading material from Shri Hari Dham Sanatan Trust — Bhagavad Gita, Sanatan Dharma and pravachan collections.",
};

export default function EbooksPage() {
  return (
    <main>
      <PageHero
        eyebrowHi="ज्ञान कोष"
        title="Spiritual"
        titleAccent="E-books"
        subtitle="Free reading material rooted in the scriptures and Guruji's teachings — for daily svadhyaya and reflection."
      />

      <section className="bg-cream-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EBOOKS.map((book, i) => (
              <ScrollReveal key={book.title} delay={(i % 4) * 0.1}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/10 bg-white/80 shadow-sm shadow-maroon/5 transition-shadow hover:shadow-xl hover:shadow-saffron/10">
                  <div className="relative">
                    <ArtPanel icon={book.icon} label={book.title} variant={book.variant} className="aspect-[3/4] w-full !rounded-none" />
                    <span className="absolute right-3 top-3 rounded-full bg-maroon-deep/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-gold-soft backdrop-blur-sm">
                      Coming Soon
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-base font-semibold leading-snug text-ink">{book.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{book.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs text-ink-soft">
                        <Languages className="h-3.5 w-3.5 text-saffron" /> {book.language}
                      </span>
                      <span className="flex cursor-not-allowed items-center gap-1.5 text-xs font-semibold text-ink-soft/50">
                        <Download className="h-3.5 w-3.5" /> Download
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2} className="mt-14 text-center">
            <p className="font-sanskrit text-lg text-saffron">शीघ्र उपलब्ध होंगी</p>
            <p className="mt-1 text-sm text-ink-soft">
              These titles are being prepared and will be available for free download soon.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
