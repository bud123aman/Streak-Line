import { HTMLAttributes } from "react";

interface Props extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  glow?: "brass" | "cyan" | "violet" | "moss" | "none";
}

const glowMap = {
  brass: "shadow-brass-glow",
  cyan: "shadow-cyan-glow",
  violet: "shadow-violet-glow",
  moss: "shadow-moss-glow",
  none: "shadow-card",
};

export function Card({ className = "", hoverable = false, glow = "none", children, ...rest }: Props) {
  const hoverClass = hoverable
    ? "holo-sheen transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 hover:border-neon-cyan/30"
    : "";

  return (
    <div
      className={`glass-panel rounded-xl ${glowMap[glow]} ${hoverClass} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
