export function RadarSweep({ size = 72 }: { size?: number }) {
  return (
    <div
      className="relative overflow-hidden rounded-full border border-neon-cyan/30 bg-black/60"
      style={{ width: size, height: size }}
    >
      <div className="radar-sweep" />
      <div className="absolute inset-0 rounded-full" style={{
        backgroundImage:
          "repeating-radial-gradient(circle, rgba(34,211,238,0.15) 0, rgba(34,211,238,0.15) 1px, transparent 1px, transparent 25%)",
      }} />
      <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-cyan shadow-[0_0_6px_2px_rgba(34,211,238,0.8)]" />
    </div>
  );
}
