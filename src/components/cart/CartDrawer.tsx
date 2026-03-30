"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash } from "@phosphor-icons/react";
import { useCart, getItemPrice } from "@/context/CartContext";
import Button from "../ui/Button";
import Link from "next/link";

export default function CartDrawer() {
  const { state, dispatch, cartTotal, cartCount } = useCart();

  return (
    <AnimatePresence>
      {state.isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[60]"
            onClick={() => dispatch({ type: "CLOSE_DRAWER" })}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-cream z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/5">
              <h2 className="font-heading font-bold text-sm uppercase tracking-[0.15em]">
                Cart ({cartCount})
              </h2>
              <button
                onClick={() => dispatch({ type: "CLOSE_DRAWER" })}
                className="p-1 cursor-pointer hover:opacity-50 transition-opacity"
              >
                <X size={20} weight="bold" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {state.items.length === 0 ? (
                <div className="text-center py-20">
                  <img src="/stickers/cart.svg" alt="Empty cart" className="w-12 h-12 mx-auto mb-3 opacity-40" />
                  <p className="font-heading font-bold text-sm mb-1">Your cart is empty</p>
                  <p className="text-muted-gray text-xs mb-6">Time to treat your fur baby.</p>
                  <Link href="/products" onClick={() => dispatch({ type: "CLOSE_DRAWER" })}>
                    <Button variant="outline" size="sm">Shop Drops</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {state.items.map((item) => {
                    const itemPrice = getItemPrice(item);
                    return (
                      <div key={item.bundle.id} className="bg-white p-4 border border-black/5">
                        <div className="flex gap-3">
                          <div className="w-14 h-14 bg-cream-dark flex items-center justify-center shrink-0 p-1">
                            <img src={item.product.bottleImage} alt={item.product.name} className="max-h-full object-contain drop-shadow" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-heading font-bold text-xs">{item.product.name}</p>
                            <p className="text-[11px] text-muted-gray">
                              {item.bundle.bottles} {item.bundle.bottles === 1 ? "bottle" : "bottles"}
                            </p>
                            {item.isSubscription && (
                              <span className="inline-block text-[9px] font-heading font-bold uppercase tracking-widest bg-forest text-white px-1.5 py-0.5 mt-1">
                                Subscribe 15% off
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => dispatch({ type: "REMOVE_ITEM", bundleId: item.bundle.id })}
                            className="self-start p-0.5 cursor-pointer hover:opacity-50"
                          >
                            <Trash size={14} weight="bold" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-black/5">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => dispatch({ type: "UPDATE_QUANTITY", bundleId: item.bundle.id, quantity: item.quantity - 1 })}
                              className="w-7 h-7 flex items-center justify-center border border-black/10 cursor-pointer hover:bg-black hover:text-white transition-colors"
                            >
                              <Minus size={10} weight="bold" />
                            </button>
                            <span className="font-heading font-bold text-xs w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => dispatch({ type: "UPDATE_QUANTITY", bundleId: item.bundle.id, quantity: item.quantity + 1 })}
                              className="w-7 h-7 flex items-center justify-center border border-black/10 cursor-pointer hover:bg-black hover:text-white transition-colors"
                            >
                              <Plus size={10} weight="bold" />
                            </button>
                          </div>
                          <span className="font-heading font-bold text-sm">${itemPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {state.items.length > 0 && (
              <div className="px-6 py-5 border-t border-black/5 bg-white">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-heading font-bold text-xs uppercase tracking-[0.15em]">Total</span>
                  <span className="font-heading font-bold text-lg">${cartTotal.toFixed(2)}</span>
                </div>
                <Link href="/checkout" onClick={() => dispatch({ type: "CLOSE_DRAWER" })}>
                  <Button size="lg" fullWidth>
                    Checkout — ${cartTotal.toFixed(2)}
                  </Button>
                </Link>
                <p className="text-center text-[10px] text-muted-gray mt-3">
                  Free shipping over $50 · Money-back guarantee
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
