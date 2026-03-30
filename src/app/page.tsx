"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, Star, ArrowLeft,
  Flask, ShieldCheck, Certificate, TestTube, Dog,
  Heart, Check, Sparkle, Lightning, Leaf, Drop,
  Eyedropper, Target, FirstAid
} from "@phosphor-icons/react";
import MarqueeBanner from "@/components/sections/MarqueeBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { AccordionItem } from "@/components/ui/Accordion";
import { products, generalFaqs } from "@/lib/data";

/* ── Hero with Lifestyle Photo ────────────────────────── */
function HeroSection() {
  return (
    <section className="bg-cream relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh] items-center gap-8">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:pr-12 py-16 lg:py-0 relative z-10"
          >
            <Badge color="green" className="mb-6">Vet-Approved Pet Wellness</Badge>

            <h1 className="font-heading font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] mb-6 tracking-tight">
              They can&apos;t tell you they feel amazing.
              <br />
              <span className="italic text-muted-gray">But you&apos;ll see it.</span>
            </h1>

            <p className="text-muted-gray text-base sm:text-lg mb-8 max-w-md leading-relaxed">
              Science-backed drops that boost your pet&apos;s health from the inside
              out. Just add to food. That&apos;s it.
            </p>

            <div className="flex gap-4 mb-10">
              <Link href="/products">
                <Button size="lg">
                  Shop All <ArrowRight size={16} weight="bold" />
                </Button>
              </Link>
              <Link href="/products/longevity-drops">
                <Button size="lg" variant="outline">
                  Best Seller
                </Button>
              </Link>
            </div>

            {/* Mini trust strip */}
            <div className="flex flex-wrap gap-6 text-[10px] font-heading font-bold uppercase tracking-[0.15em] text-muted-gray">
              <span className="flex items-center gap-1.5"><Check size={12} weight="bold" className="text-forest" /> Vet Formulated</span>
              <span className="flex items-center gap-1.5"><Check size={12} weight="bold" className="text-forest" /> 90-Day Guarantee</span>
              <span className="flex items-center gap-1.5"><Check size={12} weight="bold" className="text-forest" /> Free Shipping $50+</span>
            </div>
          </motion.div>

          {/* Right — Lifestyle Photo Collage */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[90vh]"
          >
            {/* Hero banner — product lineup photo */}
            <div className="relative h-[50vh] lg:h-full overflow-hidden">
              <img
                src="/images/hero-banner.png"
                alt="Zoomies product lineup with happy dog"
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/30 to-transparent lg:block hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent lg:hidden" />

              {/* Floating product card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute bottom-6 left-6 right-6 sm:right-auto sm:w-64 bg-white/95 backdrop-blur-sm p-4 border border-black/5"
              >
                <div className="flex items-center gap-3">
                  <img src="/images/bottle-longevity.png" alt="Longevity Drops" className="h-14 object-contain shrink-0" />
                  <div>
                    <p className="font-heading font-bold text-xs">Best Seller</p>
                    <p className="text-[10px] text-muted-gray">Longevity Drops</p>
                    <p className="font-heading font-bold text-sm text-forest">$41.65/mo</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ── Scrolling product strip with photos ─────────────── */
function ProductScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = dir === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-white border-y border-black/5">
      <Container>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight">
              Shop by concern
            </h2>
            <p className="text-muted-gray text-sm mt-1">Targeted drops for what matters most.</p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 border border-black/10 flex items-center justify-center cursor-pointer hover:bg-forest hover:text-white transition-colors"
            >
              <ArrowLeft size={16} weight="bold" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 border border-black/10 flex items-center justify-center cursor-pointer hover:bg-forest hover:text-white transition-colors"
            >
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>
        </div>
      </Container>

      <div ref={scrollRef} className="product-scroll pl-4 sm:pl-[max(1rem,calc((100vw-80rem)/2+1rem))]">
        {products.map((product) => (
          <Link key={product.slug} href={`/products/${product.slug}`} className="block group">
            <div className="w-[280px] sm:w-[320px] mr-[2px]">
              {/* Bottle image */}
              <div className="bg-cream-dark aspect-[3/4] flex items-center justify-center relative overflow-hidden p-6">
                <img
                  src={product.bottleImage}
                  alt={product.name}
                  className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-xl"
                />
                <span className="absolute top-3 left-3 bg-forest text-white text-[10px] font-heading font-bold uppercase tracking-widest px-2 py-0.5">
                  {product.category}
                </span>
              </div>
              {/* Info */}
              <div className="py-3 pr-4">
                <h3 className="font-heading font-bold text-sm group-hover:underline underline-offset-4">
                  {product.name}
                </h3>
                <p className="text-muted-gray text-xs mt-0.5">{product.tagline}</p>
                <p className="font-heading font-bold text-sm mt-1 text-forest">
                  From ${product.bundles[0].subscribePrice.toFixed(2)}
                </p>
              </div>
            </div>
          </Link>
        ))}
        <div className="w-8 shrink-0" />
      </div>
    </section>
  );
}

/* ── Marquee divider ───────────────────────────────────── */
function BenefitMarquee() {
  const text = "JOINT SUPPORT  \u00b7  SHINY COAT  \u00b7  MORE ENERGY  \u00b7  HEART HEALTH  \u00b7  CALM ANXIETY  \u00b7  GUT HEALTH  \u00b7  ";
  return (
    <div className="bg-forest py-3 marquee-container">
      <div className="marquee-track-slow">
        {[...Array(4)].map((_, i) => (
          <span key={i} className="whitespace-nowrap text-sm font-heading font-bold tracking-[0.2em] uppercase px-4 text-white/90">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Lifestyle Photo + Stats Banner ──────────────────── */
function PhotoStatsBanner() {
  return (
    <section className="relative bg-forest overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Photo side */}
        <div className="relative h-[40vh] lg:h-[50vh]">
          <img
            src="/images/healthy-dog.jpg"
            alt="Two happy dogs running"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forest hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-forest lg:hidden" />
        </div>

        {/* Stats side */}
        <div className="relative z-10 flex items-center py-16 lg:py-0">
          <div className="px-8 lg:px-16 w-full">
            <span className="inline-block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber mb-4">
              By the Numbers
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-white mb-10 leading-tight">
              Results you can measure.
              <br />
              <span className="italic text-white/40">Not just marketing.</span>
            </h2>

            <div className="grid grid-cols-2 gap-6">
              {[
                { big: "10,000+", label: "Happy Pets" },
                { big: "93%", label: "See Results" },
                { big: "4.9\u2605", label: "Avg Rating" },
                { big: "90 Days", label: "Money Back" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-white">{item.big}</div>
                  <p className="text-white/40 text-xs uppercase tracking-[0.15em] mt-1">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Backed by Science with Photo ────────────────────── */
function BackedByScience() {
  const studies = [
    { icon: <Flask size={28} weight="bold" />, stat: "300+", label: "Published NMN studies on mammalian aging" },
    { icon: <TestTube size={28} weight="bold" />, stat: "51%", label: "NAD+ increase observed in clinical trials within 30 days" },
    { icon: <Dog size={28} weight="bold" />, stat: "2.4 yrs", label: "Average lifespan extension in canine longevity studies" },
    { icon: <Heart size={28} weight="bold" />, stat: "89%", label: "Reduction in age-related cardiac biomarkers" },
  ];

  return (
    <section className="bg-cream-dark py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          {/* Photo side with overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative h-[40vh] lg:h-auto min-h-[400px] overflow-hidden"
          >
            <img
              src="/images/supplement.jpg"
              alt="Supplement science"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-forest/80" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
              <Flask size={48} weight="bold" className="text-amber mb-4" />
              <span className="inline-block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber mb-3">
                Research-Backed
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-center leading-tight">
                Not marketing claims.
                <br />
                <span className="italic text-white/50">Peer-reviewed science.</span>
              </h2>
              <p className="text-white/50 text-xs mt-4 max-w-sm text-center leading-relaxed">
                Every ingredient backed by published research. NMN is the most studied longevity molecule of the decade.
              </p>
              <div className="flex flex-wrap justify-center gap-3 text-[9px] font-heading font-bold uppercase tracking-widest text-white/30 mt-6">
                <span>Harvard Medical School</span>
                <span>&middot;</span>
                <span>Nature Aging</span>
                <span>&middot;</span>
                <span>Cell Metabolism</span>
              </div>
            </div>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-[2px]">
            {studies.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-forest p-6 sm:p-8 text-white"
              >
                <div className="text-amber mb-3">{s.icon}</div>
                <div className="font-heading font-bold text-2xl sm:text-3xl tracking-tight mb-1">{s.stat}</div>
                <p className="text-white/60 text-xs leading-relaxed">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Results Timeline ─────────────────────────────────── */
function ResultsTimeline() {
  const milestones = [
    { week: "Week 1", title: "Absorption Begins", desc: "NMN converts to NAD+ and begins restoring cellular energy. Most pets show increased appetite.", icon: <Lightning size={20} weight="bold" /> },
    { week: "Week 2-3", title: "Energy Returns", desc: "Mitochondrial function improves. You'll notice more playfulness, longer walks, quicker recovery.", icon: <Sparkle size={20} weight="bold" /> },
    { week: "Week 4-6", title: "Visible Changes", desc: "Coat gets shinier, joints loosen up, stairs get easier. 89% of pet parents see results by week 4.", icon: <Star size={20} weight="fill" /> },
    { week: "Week 8+", title: "Full Effect", desc: "Deep cellular repair. Improved heart health markers, sustained energy, and a happier, younger-acting pet.", icon: <Heart size={20} weight="bold" /> },
  ];

  return (
    <section className="bg-cream py-20">
      <Container>
        <div className="text-center mb-14">
          <span className="inline-block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber mb-3">
            What to Expect
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-3">
            Results you can see.
            <br />
            <span className="italic text-muted-gray">Week by week.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-[2px] max-w-5xl mx-auto">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-white p-6 relative"
            >
              <div className="w-10 h-10 bg-forest/10 flex items-center justify-center text-forest mb-4">
                {m.icon}
              </div>
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber">{m.week}</span>
              <h3 className="font-heading font-bold text-base mt-1 mb-2">{m.title}</h3>
              <p className="text-muted-gray text-xs leading-relaxed">{m.desc}</p>
              {i < milestones.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 text-muted-gray/30 z-10">
                  <ArrowRight size={20} weight="bold" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Trust Badges ─────────────────────────────────────── */
function TrustBadges() {
  const badges = [
    { icon: <ShieldCheck size={32} weight="bold" />, title: "Vet Formulated", desc: "Developed with board-certified veterinarians" },
    { icon: <Certificate size={32} weight="bold" />, title: "GMP Certified", desc: "Manufactured in FDA-registered facilities" },
    { icon: <TestTube size={32} weight="bold" />, title: "Third-Party Tested", desc: "Every batch tested for purity and potency" },
    { icon: <Leaf size={32} weight="bold" />, title: "Clean Ingredients", desc: "No fillers, artificial flavors, or preservatives" },
    { icon: <ShieldCheck size={32} weight="bold" />, title: "90-Day Guarantee", desc: "Full refund if you don't see results" },
    { icon: <Dog size={32} weight="bold" />, title: "10,000+ Happy Pets", desc: "Trusted by pet parents nationwide" },
  ];

  return (
    <section className="bg-white py-16 border-y border-black/5">
      <Container>
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-2">
            Why pet parents trust Zoomies
          </h2>
          <p className="text-muted-gray text-sm">Quality you can verify. Results you can see.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-[2px]">
          {badges.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-cream p-5 text-center"
            >
              <div className="text-forest mx-auto mb-3 flex justify-center">{b.icon}</div>
              <h3 className="font-heading font-bold text-xs mb-1">{b.title}</h3>
              <p className="text-muted-gray text-[10px] leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── NMN vs Competitors ───────────────────────────────── */
function ComparisonSection() {
  const rows = [
    { feature: "Cellular-level repair", zoomies: true, glucosamine: false, fishOil: false, multivitamin: false },
    { feature: "Clinically studied", zoomies: true, glucosamine: true, fishOil: true, multivitamin: false },
    { feature: "Targets aging at the source", zoomies: true, glucosamine: false, fishOil: false, multivitamin: false },
    { feature: "Boosts NAD+ levels", zoomies: true, glucosamine: false, fishOil: false, multivitamin: false },
    { feature: "Joint & mobility support", zoomies: true, glucosamine: true, fishOil: false, multivitamin: false },
    { feature: "Heart & cognitive health", zoomies: true, glucosamine: false, fishOil: true, multivitamin: false },
    { feature: "Easy liquid drops", zoomies: true, glucosamine: false, fishOil: false, multivitamin: false },
    { feature: "All-in-one formula", zoomies: true, glucosamine: false, fishOil: false, multivitamin: true },
  ];

  return (
    <section className="bg-cream py-20">
      <Container>
        <div className="text-center mb-12">
          <span className="inline-block text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber mb-3">
            See the Difference
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-3">
            Not all supplements are created equal.
          </h2>
          <p className="text-muted-gray text-sm max-w-lg mx-auto">
            NMN targets aging at the cellular level. Other supplements only treat symptoms.
          </p>
        </div>

        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-black">
                <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em]">Feature</th>
                <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em] text-center bg-forest text-white">Zoomies NMN</th>
                <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em] text-center">Glucosamine</th>
                <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em] text-center">Fish Oil</th>
                <th className="p-4 font-heading font-bold text-xs uppercase tracking-[0.1em] text-center hidden sm:table-cell">Multivitamin</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-black/5">
                  <td className="p-4 text-sm font-heading font-bold">{row.feature}</td>
                  <td className="p-4 text-center bg-forest/5">
                    {row.zoomies ? <Check size={18} weight="bold" className="text-forest mx-auto" /> : <span className="text-muted-gray">&mdash;</span>}
                  </td>
                  <td className="p-4 text-center">
                    {row.glucosamine ? <Check size={18} weight="bold" className="text-muted-gray mx-auto" /> : <span className="text-muted-gray">&mdash;</span>}
                  </td>
                  <td className="p-4 text-center">
                    {row.fishOil ? <Check size={18} weight="bold" className="text-muted-gray mx-auto" /> : <span className="text-muted-gray">&mdash;</span>}
                  </td>
                  <td className="p-4 text-center hidden sm:table-cell">
                    {row.multivitamin ? <Check size={18} weight="bold" className="text-muted-gray mx-auto" /> : <span className="text-muted-gray">&mdash;</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

/* ── Photo-Driven "Why Zoomies" Section ──────────────── */
function WhyZoomies() {
  const reasons = [
    { icon: <Drop size={24} weight="bold" />, title: "Drops, Not Pills", desc: "Faster absorption. Easier to give. Just mix into food." },
    { icon: <Eyedropper size={24} weight="bold" />, title: "Science First", desc: "Every ingredient is research-backed. We publish our sources." },
    { icon: <FirstAid size={24} weight="bold" />, title: "Vet Approved", desc: "Formulated with vets. Third-party tested. GMP-certified." },
    { icon: <Target size={24} weight="bold" />, title: "Targeted", desc: "Not a one-size-fits-all multivitamin. Precision formulas." },
  ];

  return (
    <section className="bg-white py-0">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Photo side */}
        <div className="relative h-[50vh] lg:h-auto min-h-[500px] overflow-hidden">
          <img
            src="/images/dog-owner.jpg"
            alt="Happy pet owner with dog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <div className="bg-white/95 backdrop-blur-sm p-5 max-w-xs">
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={12} weight="fill" className="text-amber" />
                ))}
              </div>
              <p className="text-xs leading-relaxed text-soft-black mb-2">
                &ldquo;Our vet asked what we changed &mdash; Luna looks 3 years younger.&rdquo;
              </p>
              <p className="text-[10px] font-heading font-bold text-muted-gray">David K. &middot; Luna&apos;s parent</p>
            </div>
          </div>
        </div>

        {/* Content side */}
        <div className="flex flex-col justify-center p-8 lg:p-16">
          <Badge color="green" className="mb-4 w-fit">Why Zoomies</Badge>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6 leading-tight">
            The supplement brand
            <br />
            <span className="italic text-muted-gray">your vet would actually recommend.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {reasons.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 bg-forest/10 flex items-center justify-center text-forest shrink-0">
                  {r.icon}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm mb-1">{r.title}</h3>
                  <p className="text-muted-gray text-xs leading-relaxed">{r.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Link href="/products">
            <Button variant="outline" size="md">
              Shop Now <ArrowRight size={14} weight="bold" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── How it works ────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { num: "01", title: "Pick Your Drops", desc: "Choose the formula that matches your pet's needs.", icon: <Eyedropper size={40} weight="duotone" /> },
    { num: "02", title: "Add to Food", desc: "Squeeze drops onto wet or dry food. Tasteless.", icon: <Drop size={40} weight="duotone" /> },
    { num: "03", title: "Watch Them Thrive", desc: "See results within weeks. More energy, shinier coat.", icon: <Sparkle size={40} weight="duotone" /> },
  ];

  return (
    <section className="bg-cream-dark py-20">
      <Container>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-center mb-3">
          Stupid simple. That&apos;s the point.
        </h2>
        <p className="text-muted-gray text-sm text-center mb-14 max-w-md mx-auto">
          Three steps to a healthier, happier pet. No complicated routines.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-white p-10 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-forest/5 flex items-center justify-center text-forest">
                {step.icon}
              </div>
              <div className="font-heading font-bold text-5xl text-forest/10 mb-1">{step.num}</div>
              <h3 className="font-heading font-bold text-base mb-2">{step.title}</h3>
              <p className="text-muted-gray text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Testimonials with Photos ─────────────────────────── */
function Testimonials() {
  const reviews = [
    { name: "Sarah M.", pet: "Max \u00b7 Golden Retriever \u00b7 11yr", quote: "Max could barely climb the stairs. 3 weeks on Zoomies and he's chasing squirrels again. I literally cried.", product: "Longevity Drops", img: "/images/senior-dog.jpg" },
    { name: "Mike T.", pet: "Bear \u00b7 Rottweiler \u00b7 8yr", quote: "Bear was limping on walks. Two weeks on Joint Drops and he's trotting around the park. Game changer.", product: "Joint Drops", img: "/images/active-dog.jpg" },
    { name: "Rachel S.", pet: "Buddy \u00b7 Border Collie \u00b7 4yr", quote: "Buddy used to destroy the house during thunderstorms. Now he just lies on his bed. These drops are magic.", product: "Calming Drops", img: "/images/calm-dog.jpg" },
  ];

  return (
    <section className="bg-white py-20">
      <Container>
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight">
            Real pets. Real results.
          </h2>
          <span className="hidden sm:block text-muted-gray text-sm">4.9 avg from 500+ reviews</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px]">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-cream flex flex-col"
            >
              {/* Review photo */}
              <div className="h-48 overflow-hidden">
                <img src={r.img} alt={r.pet} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} weight="fill" className="text-amber" />
                  ))}
                </div>
                <p className="text-soft-black text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div>
                  <p className="font-heading font-bold text-sm">{r.name}</p>
                  <p className="text-[11px] text-muted-gray">{r.pet}</p>
                  <span className="inline-block mt-2 text-[10px] font-heading font-bold uppercase tracking-widest bg-forest text-white px-2 py-0.5">
                    {r.product}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Lifestyle Photo Grid ─────────────────────────────── */
function LifestyleGrid() {
  return (
    <section className="bg-cream-dark">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[2px]">
        {[
          { img: "/images/happy-dog-face.jpg", tag: "#ZoomiesDog" },
          { img: "/images/playful-puppy.jpg", tag: "#HealthyPup" },
          { img: "/images/cat-portrait.jpg", tag: "#ZoomiesCat" },
          { img: "/images/dog-nature.jpg", tag: "#PetWellness" },
        ].map((photo, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="aspect-square relative overflow-hidden group cursor-pointer"
          >
            <img
              src={photo.img}
              alt={photo.tag}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/40 transition-colors duration-500 flex items-center justify-center">
              <span className="text-white font-heading font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {photo.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── Guarantee ─────────────────────────────────────────── */
function GuaranteeSection() {
  return (
    <section className="bg-amber/10 py-16 border-y border-amber/20">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber/20 mb-6">
            <ShieldCheck size={36} weight="bold" className="text-amber-dark" />
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-4">
            90-Day Money-Back Guarantee
          </h2>
          <p className="text-muted-gray text-sm leading-relaxed max-w-lg mx-auto mb-6">
            If you don&apos;t see a noticeable difference in your pet&apos;s energy, mobility, or coat
            within 90 days, we&apos;ll refund every penny. No questions asked. No fine print.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-xs font-heading font-bold uppercase tracking-widest text-muted-gray">
            <span className="flex items-center gap-1.5"><Check size={14} weight="bold" className="text-forest" /> Full Refund</span>
            <span className="flex items-center gap-1.5"><Check size={14} weight="bold" className="text-forest" /> No Questions Asked</span>
            <span className="flex items-center gap-1.5"><Check size={14} weight="bold" className="text-forest" /> Free Returns</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── As Featured In ────────────────────────────────────── */
function AsSeenIn() {
  const publications = "PetMD  \u00b7  American Kennel Club  \u00b7  Whole Dog Journal  \u00b7  BarkPost  \u00b7  Dogster  \u00b7  The Dodo  \u00b7  Rover  \u00b7  PureWow  \u00b7  Forbes  \u00b7  Wired  \u00b7  ";
  return (
    <section className="bg-cream py-8 border-y border-black/5">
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

/* ── FAQ ────────────────────────────────────────────────── */
function HomeFAQ() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-4">
              Common questions
            </h2>
            <p className="text-muted-gray text-sm mb-8">
              Can&apos;t find what you&apos;re looking for? Email us at hello@thezoomies.shop
            </p>
            {/* Photo below FAQ header on desktop */}
            <div className="hidden lg:block h-64 overflow-hidden">
              <img
                src="/images/dog-portrait.jpg"
                alt="Happy dog"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            {generalFaqs.map((faq, i) => (
              <AccordionItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Final CTA with Background Photo ──────────────────── */
function FinalCTA() {
  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden">
      {/* Background photo */}
      <img
        src="/images/happy-dog-face.jpg"
        alt="Happy dog"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-forest/85" />

      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto text-white py-20">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Your pet deserves
            <br />
            <span className="italic text-white/50">to feel this good.</span>
          </h2>
          <p className="text-white/50 text-sm mb-8 max-w-md mx-auto">
            Free shipping over $50. 90-day money-back guarantee.
            Cancel subscription anytime.
          </p>
          <Link href="/products">
            <Button size="lg" variant="secondary">
              Shop All Drops <ArrowRight size={16} weight="bold" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}

/* ── Page ───────────────────────────────────────────────── */
export default function Home() {
  return (
    <main>
      <MarqueeBanner />
      <Navbar />
      <HeroSection />
      <BenefitMarquee />
      <ProductScroll />
      <PhotoStatsBanner />
      <BackedByScience />
      <ResultsTimeline />
      <WhyZoomies />
      <ComparisonSection />
      <HowItWorks />
      <TrustBadges />
      <Testimonials />
      <LifestyleGrid />
      <AsSeenIn />
      <GuaranteeSection />
      <HomeFAQ />
      <FinalCTA />
      <Footer />
      <CartDrawer />
    </main>
  );
}
