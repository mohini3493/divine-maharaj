"use client";

type Particle = {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: "animate-float-slow" | "animate-float-slower";
  opacity: number;
};

const PARTICLES: Particle[] = [
  { left: "6%", top: "18%", size: 5, delay: "0s", duration: "animate-float-slow", opacity: 0.7 },
  { left: "14%", top: "62%", size: 3, delay: "1.2s", duration: "animate-float-slower", opacity: 0.5 },
  { left: "22%", top: "35%", size: 4, delay: "2.1s", duration: "animate-float-slow", opacity: 0.6 },
  { left: "33%", top: "80%", size: 6, delay: "0.6s", duration: "animate-float-slower", opacity: 0.45 },
  { left: "48%", top: "12%", size: 3, delay: "1.8s", duration: "animate-float-slow", opacity: 0.65 },
  { left: "58%", top: "55%", size: 5, delay: "0.3s", duration: "animate-float-slower", opacity: 0.5 },
  { left: "68%", top: "28%", size: 4, delay: "2.6s", duration: "animate-float-slow", opacity: 0.6 },
  { left: "77%", top: "70%", size: 6, delay: "1s", duration: "animate-float-slower", opacity: 0.4 },
  { left: "85%", top: "20%", size: 3, delay: "0.8s", duration: "animate-float-slow", opacity: 0.65 },
  { left: "91%", top: "50%", size: 5, delay: "1.6s", duration: "animate-float-slower", opacity: 0.5 },
  { left: "38%", top: "45%", size: 3, delay: "2.3s", duration: "animate-float-slow", opacity: 0.55 },
  { left: "3%", top: "85%", size: 4, delay: "0.4s", duration: "animate-float-slower", opacity: 0.5 },
];

export default function FloatingParticles({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-gold ${p.duration}`}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDelay: p.delay,
            boxShadow: "0 0 8px 2px rgba(244,196,48,0.6)",
          }}
        />
      ))}
    </div>
  );
}
