import ScrollReveal from "./ScrollReveal";

type SectionHeadingProps = {
  eyebrow: string;
  eyebrowHi?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  eyebrowHi,
  title,
  titleAccent,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <ScrollReveal className={`flex flex-col ${isCenter ? "items-center text-center" : "items-start text-left"}`}>
      <span
        className={`mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] ${
          light ? "text-gold-soft" : "text-saffron"
        }`}
      >
        {eyebrowHi && <span className="font-sanskrit text-sm normal-case tracking-normal">{eyebrowHi}</span>}
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${
          light ? "text-cream-soft" : "text-ink"
        }`}
      >
        {title} {titleAccent && <span className={light ? "text-gradient-gold" : "text-gradient-saffron"}>{titleAccent}</span>}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed ${
            light ? "text-cream-deep/80" : "text-ink-soft"
          } ${isCenter ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-saffron via-gold to-temple-red" />
    </ScrollReveal>
  );
}
