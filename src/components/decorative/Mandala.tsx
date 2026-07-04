type MandalaProps = {
  className?: string;
  size?: number;
  color?: string;
  spin?: "slow" | "slower" | "none";
};

export default function Mandala({
  className = "",
  size = 500,
  color = "currentColor",
  spin = "slow",
}: MandalaProps) {
  const spinClass =
    spin === "slow" ? "animate-spin-slow" : spin === "slower" ? "animate-spin-slower" : "";

  const petals = Array.from({ length: 16 });

  return (
    <svg
      viewBox="0 0 500 500"
      width={size}
      height={size}
      className={`${spinClass} ${className}`}
      style={{ color }}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="250" cy="250" r="240" opacity="0.25" />
        <circle cx="250" cy="250" r="200" opacity="0.3" />
        <circle cx="250" cy="250" r="160" opacity="0.35" />
        <circle cx="250" cy="250" r="70" opacity="0.4" />
        {petals.map((_, i) => {
          const angle = (360 / petals.length) * i;
          return (
            <g key={i} transform={`rotate(${angle} 250 250)`}>
              <path
                d="M250 250 C 230 150, 230 80, 250 30 C 270 80, 270 150, 250 250 Z"
                opacity="0.28"
              />
              <circle cx="250" cy="45" r="6" opacity="0.5" />
            </g>
          );
        })}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (360 / 24) * i;
          return (
            <g key={`dot-${i}`} transform={`rotate(${angle} 250 250)`}>
              <circle cx="250" cy="90" r="3" opacity="0.4" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
