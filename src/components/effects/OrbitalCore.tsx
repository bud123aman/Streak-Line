export function OrbitalCore() {
  return (
    <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
      {/* Outer glow halo */}
      <div className="absolute h-full w-full rounded-full bg-neon-violet/20 blur-3xl" />

      {/* Accretion disk — rotating conic gradient ring */}
      <div className="absolute h-full w-full animate-spin-slow rounded-full opacity-80 [background:conic-gradient(from_0deg,#22D3EE,#A78BFA_25%,#000000_50%,#2DD4BF_75%,#22D3EE)] [mask-image:radial-gradient(circle,transparent_58%,black_62%,black_78%,transparent_82%)]" />

      {/* Secondary counter-rotating ring for depth */}
      <div className="absolute h-[85%] w-[85%] animate-spin-reverse-slow rounded-full opacity-60 [background:conic-gradient(from_90deg,transparent,#38BDF8_20%,transparent_40%)] [mask-image:radial-gradient(circle,transparent_60%,black_64%,black_72%,transparent_76%)]" />

      {/* Core */}
      <div className="relative z-10 h-[46%] w-[46%] rounded-full bg-black shadow-[0_0_60px_10px_rgba(167,139,250,0.35),inset_0_0_30px_rgba(0,0,0,0.9)]" />

      {/* Orbiting satellites */}
      <div
        className="absolute h-2.5 w-2.5 animate-orbit rounded-full bg-neon-cyan shadow-[0_0_10px_2px_rgba(34,211,238,0.8)]"
        style={{ "--orbit-radius": "9rem" } as React.CSSProperties}
      />
      <div
        className="absolute h-1.5 w-1.5 animate-orbit rounded-full bg-brass-400 shadow-[0_0_8px_2px_rgba(230,194,92,0.8)]"
        style={{ "--orbit-radius": "6.5rem", animationDuration: "9s", animationDirection: "reverse" } as React.CSSProperties}
      />
    </div>
  );
}
