"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Star as StarIcon,
  Bone, Heartbeat, Sparkle, Lightning, Shield,
  Drop, Smiley, Moon, Car, Virus, PersonSimpleRun, Leaf, Scales, Dog,
  Check, ShieldCheck, TestTube, Certificate,
} from "@phosphor-icons/react";
import { getProductBySlug, products, Product, Bundle } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import MarqueeBanner from "@/components/sections/MarqueeBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { AccordionItem } from "@/components/ui/Accordion";
import ProductCard from "@/components/ProductCard";

const iconMap: Record<string, React.ReactNode> = {
  Bone: <Bone size={32} weight="bold" />,
  Heartbeat: <Heartbeat size={32} weight="bold" />,
  Sparkle: <Sparkle size={32} weight="bold" />,
  Lightning: <Lightning size={32} weight="bold" />,
  Shield: <Shield size={32} weight="bold" />,
  Drop: <Drop size={32} weight="bold" />,
  Smiley: <Smiley size={32} weight="bold" />,
  SmileyZen: <Smiley size={32} weight="bold" />,
  Moon: <Moon size={32} weight="bold" />,
  Car: <Car size={32} weight="bold" />,
  Virus: <Virus size={32} weight="bold" />,
  PersonSimpleRun: <PersonSimpleRun size={32} weight="bold" />,
  Leaf: <Leaf size={32} weight="bold" />,
  Stomach: <Smiley size={32} weight="bold" />,
  Heart: <Heartbeat size={32} weight="bold" />,
  Scales: <Scales size={32} weight="bold" />,
  Dog: <Dog size={32} weight="bold" />,
};

function CountUp({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const startTime = performance.now();
    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, [inView, target]);
  return <span>{count}{suffix}</span>;
}

/* ── Bundle Selector ──────────────────────────────────── */
function BundleSelector({ product }: { product: Product }) {
  const { dispatch } = useCart();
  const [selectedBundle, setSelectedBundle] = useState<Bundle>(product.bundles[1] || product.bundles[0]);
  const [isSubscription, setIsSubscription] = useState(true);

  const price = isSubscription ? selectedBundle.subscribePrice : selectedBundle.oneTimePrice;
  const savings = isSubscription ? selectedBundle.oneTimePrice - selectedBundle.subscribePrice : 0;

  return (
    <div className="space-y-4">
      {/* Toggle */}
      <div className="grid grid-cols-2 gap-[2px] bg-black/5">
        <button
          onClick={() => setIsSubscription(false)}
          className={`py-3 font-heading font-bold text-xs uppercase tracking-[0.1em] cursor-pointer transition-all ${
            !isSubscription ? "bg-black text-white" : "bg-white text-muted-gray hover:bg-cream-dark"
          }`}
        >
          One-time
        </button>
        <button
          onClick={() => setIsSubscription(true)}
          className={`py-3 font-heading font-bold text-xs uppercase tracking-[0.1em] cursor-pointer transition-all ${
            isSubscription ? "bg-forest text-white" : "bg-white text-muted-gray hover:bg-cream-dark"
          }`}
        >
          Subscribe &middot; Save 15%
        </button>
      </div>

      {/* Bundles */}
      <div className="grid grid-cols-3 gap-[2px]">
        {product.bundles.map((bundle) => {
          const isSelected = selectedBundle.id === bundle.id;
          const bPrice = isSubscription ? bundle.subscribePrice : bundle.oneTimePrice;

          return (
            <button
              key={bundle.id}
              onClick={() => setSelectedBundle(bundle)}
              className={`relative py-5 px-2 text-center cursor-pointer transition-all ${
                isSelected ? "bg-amber/20 border border-amber" : "bg-cream-dark hover:bg-cream"
              }`}
            >
              {bundle.tag && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-forest text-white text-[9px] font-heading font-bold uppercase tracking-widest px-2 py-0.5 whitespace-nowrap">
                  {bundle.tag}
                </span>
              )}
              <p className="font-heading font-bold text-xs mt-1">
                {bundle.bottles} {bundle.bottles === 1 ? "Bottle" : "Bottles"}
              </p>
              <p className="font-heading font-bold text-lg mt-1">${bPrice.toFixed(2)}</p>
              <p className="text-[10px] text-muted-gray">
                ${(bPrice / bundle.bottles).toFixed(2)}/ea
              </p>
            </button>
          );
        })}
      </div>

      {/* CTA */}
      <div>
        {savings > 0 && (
          <p className="text-xs text-forest font-heading font-bold mb-2">
            You save ${savings.toFixed(2)} with subscription
          </p>
        )}
        <Button
          size="lg"
          fullWidth
          onClick={() => dispatch({
            type: "ADD_ITEM",
            product,
            bundle: selectedBundle,
            isSubscription,
          })}
        >
          Add to Cart &mdash; ${price.toFixed(2)}
        </Button>
        <div className="flex items-center justify-center gap-4 mt-3 text-[10px] text-muted-gray">
          <span>Free shipping $50+</span>
          <span>&middot;</span>
          <span>90-day guarantee</span>
          <span>&middot;</span>
          <span>Cancel anytime</span>
        </div>
      </div>
    </div>
  );
}

/* ── Product Image Gallery ────────────────────────────── */
function ProductGallerySection({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const gallery = product.galleryImages;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative bg-white flex flex-col"
    >
      {/* Main image — full size, edge to edge */}
      <div className="aspect-square bg-white overflow-hidden border border-black/5">
        <motion.img
          key={activeImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          src={gallery[activeImage]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-1 mt-1">
        {gallery.map((img, i) => (
          <button
            key={i}
            onClick={() => setActiveImage(i)}
            className={`flex-1 aspect-square overflow-hidden cursor-pointer transition-all border ${
              activeImage === i
                ? "border-forest opacity-100"
                : "border-black/5 opacity-50 hover:opacity-80"
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Vet Endorsement ──────────────────────────────────── */
function VetEndorsement({ product }: { product: Product }) {
  return (
    <section className="bg-forest text-white py-0 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr]">
        {/* Vet photo */}
        <div className="h-[300px] lg:h-auto relative overflow-hidden">
          <img
            src="/images/vet-recommended.webp"
            alt="Veterinarian with dog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forest hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-forest lg:hidden" />
        </div>

        {/* Quote */}
        <div className="flex items-center py-12 px-8 lg:px-16">
          <div>
            <span className="inline-block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber mb-4">
              Veterinarian Recommended
            </span>
            <p className="text-white/90 text-base sm:text-lg leading-relaxed italic mb-6">
              &ldquo;{product.vetQuote.quote}&rdquo;
            </p>
            <div>
              <p className="font-heading font-bold text-sm">{product.vetQuote.name}</p>
              <p className="text-white/50 text-xs">{product.vetQuote.title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Before/After Timeline ────────────────────────────── */
function BeforeAfterTimeline({ product }: { product: Product }) {
  const colors = ["bg-cream-dark", "bg-amber/10", "bg-amber/20", "bg-forest/10"];

  return (
    <section className="bg-cream py-16">
      <Container>
        <div className="text-center mb-10">
          <span className="inline-block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber mb-3">
            Transformation
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight">
            What pet parents report
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {product.timeline.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="flex gap-4 mb-[2px]"
            >
              <div className="w-20 sm:w-24 shrink-0 flex items-center justify-center">
                <span className="font-heading font-bold text-xs uppercase tracking-widest text-forest">{t.period}</span>
              </div>
              <div className={`flex-1 ${colors[i] || "bg-cream-dark"} p-5 flex items-center`}>
                <p className="text-sm">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Product Guarantee ────────────────────────────────── */
function ProductGuarantee() {
  return (
    <section className="bg-amber/10 py-12 border-y border-amber/20">
      <Container>
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-14 h-14 bg-amber/20 flex items-center justify-center shrink-0">
            <ShieldCheck size={28} weight="bold" className="text-amber-dark" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base mb-1">90-Day Money-Back Guarantee</h3>
            <p className="text-muted-gray text-xs leading-relaxed">
              Don&apos;t see results? Get a full refund. No questions asked, no fine print. We believe in our
              product because the science backs it up.
            </p>
          </div>
          <div className="flex gap-4 shrink-0 text-[10px] font-heading font-bold uppercase tracking-widest text-muted-gray">
            <span className="flex items-center gap-1"><Check size={12} weight="bold" className="text-forest" /> Free Returns</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Trust Strip ──────────────────────────────────────── */
function TrustStrip() {
  const items = [
    { icon: <ShieldCheck size={20} weight="bold" />, text: "Vet Formulated" },
    { icon: <Certificate size={20} weight="bold" />, text: "GMP Certified" },
    { icon: <TestTube size={20} weight="bold" />, text: "Third-Party Tested" },
    { icon: <Leaf size={20} weight="bold" />, text: "No Fillers" },
  ];

  return (
    <div className="bg-forest/5 py-4 border-y border-forest/10">
      <Container>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-forest">
              {item.icon}
              <span className="font-heading font-bold text-[10px] uppercase tracking-[0.15em]">{item.text}</span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

/* ── Featured In Marquee ──────────────────────────────── */
function FeaturedInMarquee() {
  const publications = "PetMD  ·  American Kennel Club  ·  Whole Dog Journal  ·  BarkPost  ·  Dogster  ·  The Dodo  ·  Rover  ·  PureWow  ·  Forbes  ·  Wired  ·  ";
  return (
    <section className="bg-cream border-y border-black/5 py-6">
      <p className="text-center text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-muted-gray mb-4">
        As Featured In
      </p>
      <div className="marquee-container">
        <div className="marquee-track-slow">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="whitespace-nowrap text-xl sm:text-2xl font-heading font-bold tracking-wider text-black/10 px-2">
              {publications}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Product Page ──────────────────────────────────────── */
export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  if (!product) {
    return (
      <main>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-cream">
          <div className="text-center">
            <img src="/stickers/paw.svg" alt="Not found" className="w-16 h-16 mx-auto mb-4 opacity-40" />
            <h1 className="font-heading font-bold text-2xl mb-4">Product not found</h1>
            <Link href="/products"><Button>Browse Products</Button></Link>
          </div>
        </div>
      </main>
    );
  }

  const otherProducts = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <main>
      <MarqueeBanner />
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-cream border-b border-black/5">
        <Container>
          <div className="py-3 flex items-center gap-2 text-[11px] text-muted-gray uppercase tracking-[0.1em]">
            <Link href="/" className="hover:text-forest transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-forest transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-black">{product.name}</span>
          </div>
        </Container>
      </div>

      {/* ── HERO WITH GALLERY ─────────────────────── */}
      <section className="bg-cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left — Image Gallery */}
            <ProductGallerySection product={product} />

            {/* Right — Product info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-cream p-6 sm:p-10 lg:p-14 flex flex-col justify-center"
            >
              <Badge color="green" className="self-start mb-4">
                {product.category === "cat" ? "For Cats" : "For Dogs"}
              </Badge>

              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-tight mb-3">
                {product.headline.split("\n").map((line, i) => (
                  <span key={i}>
                    {i === 1 ? <span className="italic text-muted-gray">{line}</span> : line}
                    {i === 0 && <br />}
                  </span>
                ))}
              </h1>

              <p className="text-muted-gray text-sm mb-5 leading-relaxed max-w-md">
                {product.subheadline}
              </p>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} size={14} weight="fill" className="text-amber" />
                  ))}
                </div>
                <span className="text-xs text-muted-gray">4.9 &middot; 500+ reviews</span>
              </div>

              <BundleSelector product={product} />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ── TRUST STRIP ────────────────────────────── */}
      <TrustStrip />

      {/* ── STATS ──────────────────────────────────── */}
      <section className="bg-white py-16 border-b border-black/5" ref={statsRef}>
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {product.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="font-heading font-bold text-4xl sm:text-5xl tracking-tight text-forest">
                  <CountUp target={stat.value} suffix={stat.suffix} inView={statsInView} />
                </div>
                <p className="text-muted-gray text-xs mt-2 max-w-[180px] mx-auto">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── VET ENDORSEMENT ────────────────────────── */}
      <VetEndorsement product={product} />

      {/* ── HOW IT WORKS ───────────────────────────── */}
      <section className="bg-cream py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge color="green" className="mb-4">How It Works</Badge>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-4">
                The science,
                <br />
                <span className="italic text-muted-gray">simplified.</span>
              </h2>
              <p className="text-muted-gray text-sm leading-relaxed max-w-md">
                {product.howItWorks}
              </p>
            </div>

            <div className="grid gap-[2px]">
              {product.benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 flex gap-4 items-start"
                >
                  <div className="shrink-0 w-12 h-12 bg-forest/10 flex items-center justify-center text-forest">
                    {iconMap[benefit.icon] || <Sparkle size={32} weight="bold" />}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm mb-1">{benefit.title}</h3>
                    <p className="text-muted-gray text-xs leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── BEFORE/AFTER TIMELINE ──────────────────── */}
      <BeforeAfterTimeline product={product} />

      {/* ── INGREDIENTS ────────────────────────────── */}
      <section className="bg-white py-16 border-y border-black/5">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-2">
              What&apos;s inside
            </h2>
            <p className="text-muted-gray text-sm">Clean formula. Zero fillers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2px] max-w-4xl mx-auto">
            {product.ingredients.map((ing, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-cream p-5"
              >
                <span className="inline-block font-heading font-bold text-xs bg-forest text-white px-2 py-0.5 mb-3">
                  {ing.amount}
                </span>
                <h3 className="font-heading font-bold text-sm mb-1">{ing.name}</h3>
                <p className="text-muted-gray text-xs leading-relaxed">{ing.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── DOSAGE ─────────────────────────────────── */}
      <section className="bg-cream py-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading font-bold text-3xl tracking-tight text-center mb-2">
              Dosage guide
            </h2>
            <p className="text-center text-muted-gray text-sm mb-8">
              Add drops to food. That&apos;s it.
            </p>

            <div className="bg-white border border-black/5 overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-forest text-white">
                    <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em]">Weight</th>
                    <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em]">Drops</th>
                    <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em] hidden sm:table-cell">Breeds</th>
                  </tr>
                </thead>
                <tbody>
                  {product.dosageChart.map((row, i) => (
                    <tr key={i} className="border-b border-black/5">
                      <td className="p-4 font-heading font-bold text-sm">{row.weight}</td>
                      <td className="p-4 text-sm">{row.drops}</td>
                      <td className="p-4 text-muted-gray text-xs hidden sm:table-cell">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* ── GUARANTEE ──────────────────────────────── */}
      <ProductGuarantee />

      {/* ── TESTIMONIALS ───────────────────────────── */}
      <section className="bg-white py-16 border-y border-black/5">
        <Container>
          <h2 className="font-heading font-bold text-3xl tracking-tight text-center mb-10">
            What pet parents say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px]">
            {product.testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cream p-6 flex flex-col"
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <StarIcon key={j} size={12} weight="fill" className="text-amber" />
                  ))}
                </div>
                <p className="text-soft-black text-sm leading-relaxed flex-1 mb-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-heading font-bold text-xs">{t.name}</p>
                  <p className="text-[11px] text-muted-gray">{t.dogName} · {t.breed}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── AS FEATURED IN ─────────────────────────── */}
      <FeaturedInMarquee />

      {/* ── FAQ ─────────────────────────────────────── */}
      <section className="bg-cream py-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading font-bold text-3xl tracking-tight text-center mb-10">
              Questions
            </h2>
            {product.faqs.map((faq, i) => (
              <AccordionItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── RELATED ─────────────────────────────────── */}
      <section className="bg-white py-16 border-t border-black/5">
        <Container>
          <h2 className="font-heading font-bold text-2xl tracking-tight mb-8">
            Pairs well with
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProducts.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <StickyProductCTA product={product} />
      <Footer />
      <CartDrawer />
    </main>
  );
}

function StickyProductCTA({ product }: { product: Product }) {
  const [visible, setVisible] = useState(false);
  const { state } = useCart();

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible || state.isDrawerOpen) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-black/5 py-3 px-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={product.bottleImage} alt={product.name} className="h-8 object-contain" />
          <div>
            <p className="font-heading font-bold text-xs">{product.name}</p>
            <p className="text-[11px] text-muted-gray">
              From ${(product.bundles[1]?.subscribePrice || product.bundles[0].subscribePrice).toFixed(2)}
            </p>
          </div>
        </div>
        <Button size="sm" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Shop Now
        </Button>
      </div>
    </motion.div>
  );
}
