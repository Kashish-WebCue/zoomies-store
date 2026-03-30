"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Lock } from "@phosphor-icons/react";
import Link from "next/link";
import { useCart, getItemPrice } from "@/context/CartContext";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CheckoutPage() {
  const { state, dispatch, cartTotal } = useCart();
  const [step, setStep] = useState<"form" | "confirmed">("form");

  const shipping = cartTotal >= 50 ? 0 : 5.99;
  const total = cartTotal + shipping;

  if (step === "confirmed") {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border border-black/5 p-8 sm:p-12 text-center max-w-lg w-full"
        >
          <CheckCircle size={64} weight="bold" className="mx-auto mb-6" />
          <h1 className="font-heading font-bold text-3xl tracking-tight mb-3">Order confirmed</h1>
          <p className="text-muted-gray text-sm mb-8">
            Order #ZM-{Math.floor(Math.random() * 90000 + 10000)} is on its way.
          </p>
          <div className="bg-cream p-5 mb-8 text-left space-y-1">
            {state.items.map((item) => (
              <p key={item.bundle.id} className="text-xs text-muted-gray">
                {item.product.name} — {item.bundle.bottles} bottles x {item.quantity} — ${getItemPrice(item).toFixed(2)}
              </p>
            ))}
          </div>
          <Link href="/"><Button>Back to Home</Button></Link>
        </motion.div>
      </div>
    );
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <img src="/stickers/cart.svg" alt="Empty cart" className="w-14 h-14 mx-auto mb-4 opacity-40" />
          <h1 className="font-heading font-bold text-2xl mb-4">Cart is empty</h1>
          <Link href="/products"><Button>Shop Products</Button></Link>
        </div>
      </div>
    );
  }

  const inputClass = "w-full p-3 bg-cream border border-black/10 font-body text-sm focus:outline-none focus:border-black transition-colors";

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-cream border-b border-black/5">
        <Container>
          <div className="flex items-center h-14 gap-4">
            <Link href="/" className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-[0.1em] hover:opacity-50 transition-opacity">
              <ArrowLeft size={16} weight="bold" /> Back
            </Link>
            <div className="flex-1 text-center">
              <span className="font-heading font-bold text-sm uppercase tracking-[0.15em]">Checkout</span>
            </div>
            <Lock size={16} weight="bold" className="text-muted-gray" />
          </div>
        </Container>
      </div>

      <Container className="py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                dispatch({ type: "COMPLETE_ORDER" });
                setStep("confirmed");
              }}
              className="space-y-6"
            >
              <div className="bg-white border border-black/5 p-6">
                <h2 className="font-heading font-bold text-sm uppercase tracking-[0.1em] mb-4">Contact</h2>
                <div className="space-y-3">
                  <input type="email" required placeholder="Email address" className={inputClass} />
                  <input type="tel" placeholder="Phone (optional)" className={inputClass} />
                </div>
              </div>

              <div className="bg-white border border-black/5 p-6">
                <h2 className="font-heading font-bold text-sm uppercase tracking-[0.1em] mb-4">Shipping</h2>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" required placeholder="First name" className={inputClass} />
                    <input type="text" required placeholder="Last name" className={inputClass} />
                  </div>
                  <input type="text" required placeholder="Address" className={inputClass} />
                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" required placeholder="City" className={inputClass} />
                    <input type="text" required placeholder="State" className={inputClass} />
                    <input type="text" required placeholder="ZIP" className={inputClass} />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-black/5 p-6">
                <h2 className="font-heading font-bold text-sm uppercase tracking-[0.1em] mb-4">Payment</h2>
                <div className="space-y-3">
                  <input type="text" required placeholder="Card number" maxLength={19} className={inputClass} />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" required placeholder="MM/YY" maxLength={5} className={inputClass} />
                    <input type="text" required placeholder="CVC" maxLength={4} className={inputClass} />
                  </div>
                </div>
              </div>

              <Button type="submit" size="lg" fullWidth>
                Place Order — ${total.toFixed(2)}
              </Button>
              <p className="text-center text-[10px] text-muted-gray">
                Demo only — no real charges.
              </p>
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white border border-black/5 p-6 sticky top-20">
              <h2 className="font-heading font-bold text-sm uppercase tracking-[0.1em] mb-5 pb-3 border-b border-black/5">
                Summary
              </h2>
              <div className="space-y-4 mb-5">
                {state.items.map((item) => (
                  <div key={item.bundle.id} className="flex gap-3">
                    <div className="w-12 h-12 bg-cream-dark flex items-center justify-center shrink-0 p-1">
                      <img src={item.product.bottleImage} alt={item.product.name} className="max-h-full object-contain drop-shadow" />
                    </div>
                    <div className="flex-1">
                      <p className="font-heading font-bold text-xs">{item.product.name}</p>
                      <p className="text-[11px] text-muted-gray">
                        {item.bundle.bottles} bottles x {item.quantity}
                      </p>
                    </div>
                    <span className="font-heading font-bold text-xs">${getItemPrice(item).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-xs border-t border-black/5 pt-4">
                <div className="flex justify-between">
                  <span className="text-muted-gray">Subtotal</span>
                  <span className="font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-gray">Shipping</span>
                  <span className="font-bold">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-base font-heading font-bold pt-3 border-t border-black/5">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
