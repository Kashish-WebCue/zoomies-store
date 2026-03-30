"use client";

import Link from "next/link";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-black/5 py-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="font-logo text-[22px] font-extrabold tracking-[0.06em] text-black">
              ZOOMIES
            </span>
            <p className="text-muted-gray text-xs mt-3 leading-relaxed max-w-[200px]">
              Science-backed pet wellness drops. Targeted formulas for every concern.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-[0.15em] mb-4">Shop</h4>
            <ul className="space-y-2">
              {[
                { href: "/products", label: "All Products" },
                { href: "/products/longevity-drops", label: "Longevity" },
                { href: "/products/joint-pain-drops", label: "Joint & Mobility" },
                { href: "/products/calming-drops", label: "Calming" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted-gray text-xs hover:text-black transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-[0.15em] mb-4">More</h4>
            <ul className="space-y-2">
              {[
                { href: "/products/skin-allergy-drops", label: "Skin & Allergy" },
                { href: "/products/digestive-drops", label: "Digestive" },
                { href: "/products/cat-urinary-drops", label: "Cat Urinary" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted-gray text-xs hover:text-black transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-[0.15em] mb-4">Help</h4>
            <ul className="space-y-2 text-muted-gray text-xs">
              <li>hello@thezoomies.shop</li>
              <li>Money-Back Guarantee</li>
              <li>Free Shipping $50+</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-black/5 mt-12 pt-8 text-center text-muted-gray text-[11px]">
          &copy; {new Date().getFullYear()} Zoomies. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
