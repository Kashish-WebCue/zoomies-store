"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MarqueeBanner from "@/components/sections/MarqueeBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import Container from "@/components/ui/Container";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function ProductsPage() {
  const [filter, setFilter] = useState<"all" | "dog" | "cat">("all");
  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <main>
      <MarqueeBanner />
      <Navbar />

      <section className="bg-cream py-16 sm:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight mb-3">
              All products
            </h1>
            <p className="text-muted-gray text-sm max-w-md mx-auto">
              Targeted drops for every health concern. Pick what your pet needs.
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex justify-center gap-[2px] mb-12">
            {[
              { id: "all" as const, label: "All" },
              { id: "dog" as const, label: "Dogs" },
              { id: "cat" as const, label: "Cats" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-6 py-2.5 font-heading font-bold text-xs uppercase tracking-[0.15em] cursor-pointer transition-all ${
                  filter === f.id
                    ? "bg-forest text-white"
                    : "bg-white text-muted-gray hover:bg-cream-dark"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((product, i) => (
              <ProductCard key={product.slug} product={product} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <Footer />
      <CartDrawer />
    </main>
  );
}
