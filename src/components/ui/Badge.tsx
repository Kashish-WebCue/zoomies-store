import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  color?: "black" | "cream" | "mint" | "yellow" | "blue" | "green" | "amber";
  className?: string;
}

export default function Badge({
  children,
  color = "black",
  className = "",
}: BadgeProps) {
  const colors = {
    black: "bg-black text-white",
    cream: "bg-cream-dark text-black",
    mint: "bg-mint-green text-black",
    yellow: "bg-butter-yellow text-black",
    blue: "bg-electric-blue text-white",
    green: "bg-forest text-white",
    amber: "bg-amber text-white",
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-[11px] font-heading font-bold uppercase tracking-widest ${colors[color]} ${className}`}
    >
      {children}
    </span>
  );
}
