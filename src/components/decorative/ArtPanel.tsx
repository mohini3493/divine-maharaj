import { LucideIcon } from "lucide-react";
import Mandala from "./Mandala";

type ArtPanelProps = {
  icon: LucideIcon;
  label: string;
  className?: string;
  variant?: "saffron" | "maroon" | "gold";
};

const VARIANTS = {
  saffron: "from-saffron via-saffron-light to-gold text-cream-soft",
  maroon: "from-maroon-deep via-maroon to-temple-red text-gold-soft",
  gold: "from-gold-soft via-gold to-saffron text-maroon-deep",
};

export default function ArtPanel({ icon: Icon, label, className = "", variant = "saffron" }: ArtPanelProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br ${VARIANTS[variant]} ${className}`}
    >
      <Mandala size={420} className="absolute -right-24 -top-24 opacity-20" spin="slower" />
      <Mandala size={340} className="absolute -bottom-20 -left-20 opacity-15" spin="slow" />
      <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
          <Icon className="h-9 w-9" strokeWidth={1.5} />
        </div>
        <p className="font-display text-lg tracking-wide">{label}</p>
      </div>
      <div className="absolute inset-0 bg-noise mix-blend-overlay" />
    </div>
  );
}
