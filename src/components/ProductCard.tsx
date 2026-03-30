"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Product } from "@/lib/data";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const startingPrice = product.bundles[0].subscribePrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <Link href={`/products/${product.slug}`} className="block group">
        <div className="bg-white border border-black/5 hover:border-black/20 transition-all duration-300">
          {/* Product bottle image */}
          <div className="bg-cream-dark aspect-square flex items-center justify-center relative overflow-hidden p-6">
            <img
              src={product.bottleImage}
              alt={product.name}
              className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-xl"
            />
            <span className="absolute top-3 left-3 bg-forest text-white text-[10px] font-heading font-bold uppercase tracking-widest px-2.5 py-1">
              {product.category === "cat" ? "Cat" : "Dog"}
            </span>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="font-heading font-bold text-base mb-0.5 group-hover:underline underline-offset-4 transition-all">
              {product.name}
            </h3>
            <p className="text-muted-gray text-xs mb-3">{product.tagline}</p>
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-sm text-forest">
                From ${startingPrice.toFixed(2)}
              </span>
              <ArrowUpRight
                size={16}
                weight="bold"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
