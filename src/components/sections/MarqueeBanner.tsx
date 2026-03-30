"use client";

export default function MarqueeBanner() {
  const text =
    "FREE SHIPPING ON ORDERS OVER $50  ·  90-DAY MONEY BACK GUARANTEE  ·  VET APPROVED  ·  MADE IN USA  ·  ";

  return (
    <div className="bg-forest-dark text-white py-2 marquee-container">
      <div className="marquee-track">
        {[...Array(4)].map((_, i) => (
          <span
            key={i}
            className="whitespace-nowrap text-[11px] font-heading font-medium tracking-[0.2em] uppercase px-4"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
