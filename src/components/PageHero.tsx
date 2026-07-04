import Mandala from "@/components/decorative/Mandala";
import ScrollReveal from "@/components/ScrollReveal";

type PageHeroProps = {
  eyebrowHi: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
};

export default function PageHero({ eyebrowHi, title, titleAccent, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream-soft via-cream to-saffron-pale pt-36 pb-20 sm:pt-40 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,152,56,0.22),_transparent_60%)]" />
      <Mandala
        size={620}
        spin="slower"
        color="#FF6B00"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 opacity-[0.08]"
      />

      <ScrollReveal className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <span className="mb-3 font-sanskrit text-lg text-saffron sm:text-xl">{eyebrowHi}</span>
        <h1 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-6xl">
          {title} {titleAccent && <span className="text-gradient-saffron">{titleAccent}</span>}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{subtitle}</p>
        )}
        <div className="mt-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-saffron via-gold to-temple-red" />
      </ScrollReveal>
    </section>
  );
}
