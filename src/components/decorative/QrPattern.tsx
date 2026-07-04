const CELLS = [
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
  1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1,
  1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1,
  1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
  1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 1,
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
  0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
  1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1,
  0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0,
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
  1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 1,
  1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
];

export default function QrPattern({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-[repeat(13,minmax(0,1fr))] gap-[2px] ${className}`}>
      {CELLS.map((c, i) => (
        <span key={i} className={`aspect-square rounded-[1px] ${c ? "bg-maroon-deep" : "bg-transparent"}`} />
      ))}
    </div>
  );
}
