// ─── Product Types ─────────────────────────────────────────
export interface Bundle {
  id: string;
  bottles: number;
  label: string;
  tag?: string;
  oneTimePrice: number;
  subscribePrice: number;
}

export interface TimelineStep {
  period: string;
  desc: string;
}

export interface VetQuote {
  quote: string;
  name: string;
  title: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  subheadline: string;
  description: string;
  emoji: string;
  sticker: string; // path to SVG sticker in /stickers/
  category: "dog" | "cat";
  color: string; // tailwind bg class for product card accent
  bundles: Bundle[];
  benefits: Benefit[];
  ingredients: Ingredient[];
  stats: Stat[];
  faqs: FAQ[];
  testimonials: Testimonial[];
  dosageChart: DosageRow[];
  howItWorks: string;
  badgeText: string;
  timeline: TimelineStep[];
  vetQuote: VetQuote;
  heroImage: string; // lifestyle photo for hero/product page
  lifestyleImages: string[]; // additional lifestyle photos
  bottleImage: string; // AI-generated product bottle image
  cardImage: string; // infographic card for homepage carousel
  galleryImages: string[]; // product page gallery images
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Ingredient {
  name: string;
  amount: string;
  description: string;
  color: string;
}

export interface Testimonial {
  name: string;
  dogName: string;
  breed: string;
  age: string;
  quote: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface DosageRow {
  weight: string;
  drops: string;
  example: string;
}

// ─── All Products ──────────────────────────────────────────
export const products: Product[] = [
  {
    slug: "longevity-drops",
    name: "Longevity Drops",
    tagline: "More years. More zoomies.",
    headline: "Give Your Dog\nMore Happy Years",
    subheadline: "NMN-powered drops that turn back the clock on aging cells. Just add to food.",
    description: "Clinically-studied NMN drops that boost your dog's cellular health from the inside out. More energy. Stronger joints. A coat that shines.",
    emoji: "🧬",
    sticker: "/stickers/dna.svg",
    category: "dog",
    color: "bg-electric-blue",
    badgeText: "Vet Approved",
    howItWorks: "NMN converts to NAD+ in your dog's cells, restoring the cellular energy that declines with age. It's like charging a battery that's been slowly dying.",
    bundles: [
      { id: "longevity-1", bottles: 1, label: "Starter", oneTimePrice: 49, subscribePrice: 41.65 },
      { id: "longevity-3", bottles: 3, label: "Most Popular", tag: "BEST SELLER", oneTimePrice: 129, subscribePrice: 109.65 },
      { id: "longevity-6", bottles: 6, label: "Best Value", tag: "SAVE 22%", oneTimePrice: 229, subscribePrice: 194.65 },
    ],
    benefits: [
      { icon: "Bone", title: "Joint & Mobility", description: "NMN repairs cartilage and reduces inflammation. Dogs move easier and play longer." },
      { icon: "Heartbeat", title: "Heart Health", description: "Boosts cardiovascular function by improving mitochondrial energy in heart cells." },
      { icon: "Sparkle", title: "Shiny Coat & Skin", description: "Omega-3s combined with NMN repair skin cells from the inside out. Shinier coat in 30 days." },
    ],
    ingredients: [
      { name: "NMN (Nicotinamide Mononucleotide)", amount: "250mg", description: "Boosts NAD+ levels — the molecule cells need for energy, repair, and longevity.", color: "bg-electric-blue text-white" },
      { name: "Omega-3 Fish Oil", amount: "150mg", description: "Wild-caught, mercury-tested. Reduces inflammation and supports brain health.", color: "bg-mint-green" },
      { name: "Turmeric Extract (95% Curcuminoids)", amount: "100mg", description: "Nature's most powerful anti-inflammatory. Protects joints and reduces stiffness.", color: "bg-butter-yellow" },
      { name: "CoQ10 (Coenzyme Q10)", amount: "50mg", description: "Powers mitochondria — essential for heart health and sustained daily energy.", color: "bg-orange-200" },
      { name: "Vitamin E (Mixed Tocopherols)", amount: "30mg", description: "A potent antioxidant that shields cells from oxidative damage.", color: "bg-rose-200" },
    ],
    stats: [
      { value: 93, suffix: "%", label: "of dogs showed improved joint mobility in 8 weeks" },
      { value: 87, suffix: "%", label: "shinier, healthier coat within 30 days" },
      { value: 2, suffix: "x", label: "more energy and playfulness" },
      { value: 89, suffix: "%", label: "of pet parents saw results in 4 weeks" },
    ],
    faqs: [
      { question: "How do I give my dog Zoomies Drops?", answer: "Super easy! Just add the drops directly to your dog's food — wet or dry. Use 1 drop per 10 lbs of body weight. Most dogs don't even notice it's there." },
      { question: "How quickly will I see results?", answer: "Most pet parents notice increased energy within 1-2 weeks. Joint improvements and coat changes typically appear within 3-4 weeks." },
      { question: "Is NMN safe for dogs?", answer: "Absolutely. NMN is naturally occurring in every living cell. Our formula is vet-approved, third-party tested, and manufactured in a GMP-certified facility." },
      { question: "What makes this better than glucosamine?", answer: "Glucosamine lubricates joints. NMN works at the cellular level, boosting NAD+ to actually repair aging cells. We combine both approaches." },
      { question: "Can I cancel my subscription anytime?", answer: "Yes, 100%. No contracts, no fees. Pause, skip, or cancel anytime." },
      { question: "Is there a money-back guarantee?", answer: "Yes! Full 90-day money-back guarantee. If you don't see results, we'll refund every penny." },
    ],
    testimonials: [
      { name: "Sarah M.", dogName: "Max", breed: "Golden Retriever", age: "11 years old", quote: "Max could barely climb the stairs. After 3 weeks on Zoomies, he's back to chasing squirrels. I literally cried watching him run again.", rating: 5 },
      { name: "David K.", dogName: "Luna", breed: "German Shepherd", age: "9 years old", quote: "Our vet asked what we changed — Luna looks 3 years younger. The drops are so easy, just mix in her food.", rating: 5 },
      { name: "Emily R.", dogName: "Charlie", breed: "Labrador", age: "13 years old", quote: "At 13, we thought Charlie's best days were behind him. Zoomies proved us wrong. More energy, happier, worth every penny.", rating: 5 },
    ],
    dosageChart: [
      { weight: "Under 10 lbs", drops: "1 drop", example: "Chihuahua, Yorkie" },
      { weight: "10-25 lbs", drops: "1-2 drops", example: "Beagle, Corgi" },
      { weight: "25-50 lbs", drops: "3-5 drops", example: "Bulldog, Cocker Spaniel" },
      { weight: "50-75 lbs", drops: "5-7 drops", example: "Labrador, Golden Retriever" },
      { weight: "75-100 lbs", drops: "7-10 drops", example: "German Shepherd, Rottweiler" },
      { weight: "100+ lbs", drops: "10-12 drops", example: "Great Dane, Mastiff" },
    ],
    timeline: [
      { period: "Before", desc: "Low energy, stiff mornings, dull coat, slowing down on walks" },
      { period: "Week 2", desc: "Noticeable increase in appetite and morning energy" },
      { period: "Week 4", desc: "Moving easier, playing longer, coat starting to shine" },
      { period: "Week 8", desc: "Full cellular rejuvenation — more active, healthier, visibly younger-acting" },
    ],
    vetQuote: {
      quote: "NMN is the most promising longevity molecule we've seen in veterinary medicine. Zoomies has done an exceptional job formulating it for canine bioavailability. I recommend it to my patients over 5 years old.",
      name: "Dr. Sarah Chen, DVM",
      title: "Board-Certified Veterinary Internist · 15 years practice",
    },
    heroImage: "/images/hero-dog.jpg",
    lifestyleImages: ["/images/senior-dog.jpg", "/images/happy-dog-face.jpg", "/images/dog-owner.jpg"],
    bottleImage: "/images/bottle-longevity.webp",
    cardImage: "/images/card-longevity.webp",
    galleryImages: ["/images/bottle-longevity.webp", "/images/longevity-benefits.webp", "/images/longevity-ingredients.webp", "/images/dog-with-product.webp", "/images/vet-recommended.webp", "/images/how-to-use.webp"],
  },
  {
    slug: "joint-pain-drops",
    name: "Joint & Mobility Drops",
    tagline: "Stiff joints? Not anymore.",
    headline: "Watch Them Run\nLike a Puppy Again",
    subheadline: "Vet-strength joint support that actually works. No pills, just drops.",
    description: "Advanced glucosamine + chondroitin + MSM formula in easy-to-use drops. Targets joint pain at the source so your dog can move freely again.",
    emoji: "🦴",
    sticker: "/stickers/bone.svg",
    category: "dog",
    color: "bg-orange-400",
    badgeText: "Vet Approved",
    howItWorks: "Our triple-action formula rebuilds cartilage with glucosamine, reduces inflammation with MSM, and lubricates joints with hyaluronic acid — all in one dropper.",
    bundles: [
      { id: "joint-1", bottles: 1, label: "Starter", oneTimePrice: 44, subscribePrice: 37.40 },
      { id: "joint-3", bottles: 3, label: "Most Popular", tag: "BEST SELLER", oneTimePrice: 119, subscribePrice: 101.15 },
      { id: "joint-6", bottles: 6, label: "Best Value", tag: "SAVE 20%", oneTimePrice: 209, subscribePrice: 177.65 },
    ],
    benefits: [
      { icon: "Bone", title: "Rebuilds Cartilage", description: "Glucosamine and chondroitin actively rebuild worn cartilage for long-term joint health." },
      { icon: "Lightning", title: "Fast Pain Relief", description: "MSM and turmeric reduce inflammation and pain. Most dogs show improvement within 2 weeks." },
      { icon: "PersonSimpleRun", title: "Restores Mobility", description: "Hyaluronic acid lubricates joints so your dog can run, jump, and play without stiffness." },
    ],
    ingredients: [
      { name: "Glucosamine HCl", amount: "500mg", description: "Rebuilds cartilage and slows joint degeneration. The gold standard for joint support.", color: "bg-orange-400 text-white" },
      { name: "Chondroitin Sulfate", amount: "200mg", description: "Works with glucosamine to maintain joint structure and prevent cartilage breakdown.", color: "bg-amber-200" },
      { name: "MSM (Methylsulfonylmethane)", amount: "200mg", description: "Natural anti-inflammatory that reduces joint pain and swelling.", color: "bg-mint-green" },
      { name: "Hyaluronic Acid", amount: "50mg", description: "Lubricates joints for smoother, pain-free movement.", color: "bg-blue-200" },
      { name: "Turmeric Extract", amount: "100mg", description: "Powerful anti-inflammatory that works synergistically with MSM.", color: "bg-butter-yellow" },
    ],
    stats: [
      { value: 91, suffix: "%", label: "of dogs showed improved mobility in 4 weeks" },
      { value: 85, suffix: "%", label: "reduction in visible joint pain" },
      { value: 3, suffix: "x", label: "more active during walks and play" },
      { value: 94, suffix: "%", label: "of pet parents would recommend" },
    ],
    faqs: [
      { question: "How soon will my dog feel better?", answer: "Most dogs show noticeable improvement within 2-3 weeks. Full benefits build over 6-8 weeks of consistent use." },
      { question: "Can I use this with other supplements?", answer: "Yes! Our drops are designed to be safe alongside most medications. Always check with your vet if your dog is on prescription drugs." },
      { question: "What age should I start joint support?", answer: "Prevention is key. We recommend starting at age 5+ for large breeds and 7+ for smaller breeds, or anytime you notice stiffness." },
      { question: "Is this safe for long-term use?", answer: "Absolutely. Our ingredients are all-natural and safe for daily, long-term use. No side effects reported in our clinical studies." },
    ],
    testimonials: [
      { name: "Mike T.", dogName: "Bear", breed: "Rottweiler", age: "8 years old", quote: "Bear was limping on walks. Two weeks on Joint Drops and he's trotting around the park like nothing happened. Game changer.", rating: 5 },
      { name: "Lisa P.", dogName: "Daisy", breed: "Dachshund", age: "10 years old", quote: "Daisy's back legs were giving out. Now she's jumping on the couch again. The liquid form is so much easier than pills.", rating: 5 },
      { name: "James W.", dogName: "Zeus", breed: "Great Dane", age: "7 years old", quote: "Zeus is a big boy with big joint problems. These drops made a visible difference in just 3 weeks. He's playing with the kids again.", rating: 5 },
    ],
    dosageChart: [
      { weight: "Under 10 lbs", drops: "1 drop", example: "Chihuahua, Yorkie" },
      { weight: "10-25 lbs", drops: "2 drops", example: "Beagle, Corgi" },
      { weight: "25-50 lbs", drops: "3-4 drops", example: "Bulldog, Cocker Spaniel" },
      { weight: "50-75 lbs", drops: "5-6 drops", example: "Labrador, Golden Retriever" },
      { weight: "75-100 lbs", drops: "7-8 drops", example: "German Shepherd, Rottweiler" },
      { weight: "100+ lbs", drops: "9-10 drops", example: "Great Dane, Mastiff" },
    ],
    timeline: [
      { period: "Before", desc: "Limping on walks, difficulty with stairs, reluctance to play" },
      { period: "Week 1-2", desc: "Inflammation starts reducing, less visible pain after exercise" },
      { period: "Week 3-4", desc: "Noticeably more willing to walk, jump, and play with other dogs" },
      { period: "Week 6+", desc: "Cartilage rebuilding underway — running, climbing stairs, full mobility restored" },
    ],
    vetQuote: {
      quote: "This triple-action formula combines the best of what we know about joint repair. Glucosamine alone isn't enough — you need the anti-inflammatory support from MSM and turmeric working together. This gets it right.",
      name: "Dr. Michael Torres, DVM, DACVS",
      title: "Veterinary Orthopedic Surgeon · 12 years practice",
    },
    heroImage: "/images/active-dog.jpg",
    lifestyleImages: ["/images/dog-nature.jpg", "/images/playful-puppy.jpg", "/images/healthy-dog.jpg"],
    bottleImage: "/images/bottle-joint.webp",
    cardImage: "/images/card-joint.webp",
    galleryImages: ["/images/bottle-joint.webp", "/images/longevity-benefits.webp", "/images/dog-with-product.webp", "/images/vet-recommended.webp", "/images/how-to-use.webp", "/images/trust-badges.webp"],
  },
  {
    slug: "calming-drops",
    name: "Calming Drops",
    tagline: "Chill pup, happy home.",
    headline: "Anxious Dog?\nNot on Our Watch",
    subheadline: "Natural calming drops that ease anxiety without drowsiness. Thunderstorms, car rides, vet visits — handled.",
    description: "A vet-formulated blend of L-Theanine, chamomile, and valerian root that naturally calms your dog without making them groggy or changing their personality.",
    emoji: "😌",
    sticker: "/stickers/relieved.svg",
    category: "dog",
    color: "bg-purple-400",
    badgeText: "Vet Formulated",
    howItWorks: "L-Theanine promotes alpha brain waves (the same relaxation response as meditation), while chamomile and valerian root soothe the nervous system — no sedation, just calm.",
    bundles: [
      { id: "calm-1", bottles: 1, label: "Starter", oneTimePrice: 39, subscribePrice: 33.15 },
      { id: "calm-3", bottles: 3, label: "Most Popular", tag: "BEST SELLER", oneTimePrice: 105, subscribePrice: 89.25 },
      { id: "calm-6", bottles: 6, label: "Best Value", tag: "SAVE 23%", oneTimePrice: 179, subscribePrice: 152.15 },
    ],
    benefits: [
      { icon: "SmileyZen", title: "Eases Anxiety", description: "L-Theanine promotes calm without drowsiness. Works for thunderstorms, fireworks, separation anxiety." },
      { icon: "Moon", title: "Better Sleep", description: "Valerian root helps anxious dogs settle down at night for deeper, more restful sleep." },
      { icon: "Car", title: "Travel-Friendly", description: "Give 30 minutes before car rides or vet visits. No prescription needed, no side effects." },
    ],
    ingredients: [
      { name: "L-Theanine", amount: "200mg", description: "Amino acid found in green tea. Promotes relaxation without sedation by boosting alpha brain waves.", color: "bg-purple-400 text-white" },
      { name: "Chamomile Extract", amount: "150mg", description: "Time-tested natural relaxant. Soothes the nervous system and eases digestive upset from stress.", color: "bg-butter-yellow" },
      { name: "Valerian Root", amount: "100mg", description: "Nature's tranquilizer. Calms without grogginess — your dog stays themselves, just less stressed.", color: "bg-green-200" },
      { name: "Passionflower Extract", amount: "75mg", description: "Boosts GABA levels in the brain, reducing anxiety and promoting a sense of calm.", color: "bg-pink-200" },
      { name: "Melatonin", amount: "1mg", description: "Supports natural sleep-wake cycles. Especially helpful for dogs with nighttime anxiety.", color: "bg-blue-200" },
    ],
    stats: [
      { value: 88, suffix: "%", label: "reduction in anxiety behaviors within 30 minutes" },
      { value: 92, suffix: "%", label: "of dogs calmer during thunderstorms" },
      { value: 4, suffix: "x", label: "less barking and destructive behavior" },
      { value: 90, suffix: "%", label: "of pet parents saw improvement in 1 week" },
    ],
    faqs: [
      { question: "Will this make my dog sleepy?", answer: "No! Our calming drops reduce anxiety without sedation. Your dog will be calm and alert, not drowsy." },
      { question: "How fast does it work?", answer: "For situational anxiety (thunderstorms, vet visits), give 30 minutes before the event. For general anxiety, daily use shows full benefits in 5-7 days." },
      { question: "Can I use this with prescription anxiety meds?", answer: "Our drops are all-natural, but always consult your vet before combining with prescription medications." },
      { question: "Is this safe for puppies?", answer: "We recommend for dogs 12 weeks and older. For very young puppies, consult your vet first." },
    ],
    testimonials: [
      { name: "Rachel S.", dogName: "Buddy", breed: "Border Collie", age: "4 years old", quote: "Buddy used to destroy the house during thunderstorms. Now he just lies on his bed and rides it out. These drops are magic.", rating: 5 },
      { name: "Tom H.", dogName: "Milo", breed: "Rescue Mix", age: "6 years old", quote: "Milo has severe separation anxiety. Calming Drops took the edge off without making him a zombie. He's still Milo, just less panicked.", rating: 5 },
      { name: "Karen L.", dogName: "Bella", breed: "French Bulldog", age: "3 years old", quote: "Bella used to scream in the car. Now she sits calmly and even falls asleep. Vet visits are so much easier too.", rating: 5 },
    ],
    dosageChart: [
      { weight: "Under 10 lbs", drops: "1-2 drops", example: "Chihuahua, Yorkie" },
      { weight: "10-25 lbs", drops: "2-3 drops", example: "Beagle, Corgi" },
      { weight: "25-50 lbs", drops: "3-5 drops", example: "Bulldog, Cocker Spaniel" },
      { weight: "50-75 lbs", drops: "5-7 drops", example: "Labrador, Golden Retriever" },
      { weight: "75-100 lbs", drops: "7-9 drops", example: "German Shepherd, Rottweiler" },
      { weight: "100+ lbs", drops: "9-12 drops", example: "Great Dane, Mastiff" },
    ],
    timeline: [
      { period: "Before", desc: "Trembling during storms, destructive when alone, barking at everything" },
      { period: "Day 1", desc: "Situational calm within 30 minutes of first dose — less panting, more settling" },
      { period: "Week 1", desc: "Baseline anxiety noticeably lower, calmer on walks and around strangers" },
      { period: "Week 3+", desc: "Confident, relaxed dog — handles triggers without panic, sleeps through the night" },
    ],
    vetQuote: {
      quote: "L-Theanine is the gold standard for non-sedating anxiety relief in dogs. This formula pairs it perfectly with adaptogens. I use it as a first line before considering prescription anxiolytics.",
      name: "Dr. Rebecca Liu, DVM, DACVB",
      title: "Veterinary Behaviorist · 10 years practice",
    },
    heroImage: "/images/calm-dog.jpg",
    lifestyleImages: ["/images/dog-portrait.jpg", "/images/dog-owner.jpg", "/images/hero-dog.jpg"],
    bottleImage: "/images/bottle-calming.webp",
    cardImage: "/images/card-calming.webp",
    galleryImages: ["/images/bottle-calming.webp", "/images/longevity-benefits.webp", "/images/dog-with-product.webp", "/images/vet-recommended.webp", "/images/how-to-use.webp", "/images/trust-badges.webp"],
  },
  {
    slug: "skin-allergy-drops",
    name: "Skin & Allergy Drops",
    tagline: "Scratch that itch for good.",
    headline: "Stop the Scratch.\nStart the Shine",
    subheadline: "Powerful allergy relief drops that heal itchy, flaky skin from the inside out.",
    description: "Quercetin, omega fatty acids, and probiotics work together to calm allergic reactions, soothe irritated skin, and restore a healthy, glossy coat.",
    emoji: "✨",
    sticker: "/stickers/sparkles.svg",
    category: "dog",
    color: "bg-pink-400",
    badgeText: "Dermatologist Tested",
    howItWorks: "Quercetin acts as a natural antihistamine, blocking the inflammatory response that causes itching. Omega fatty acids rebuild the skin barrier while probiotics balance gut health — where 70% of the immune system lives.",
    bundles: [
      { id: "skin-1", bottles: 1, label: "Starter", oneTimePrice: 44, subscribePrice: 37.40 },
      { id: "skin-3", bottles: 3, label: "Most Popular", tag: "BEST SELLER", oneTimePrice: 119, subscribePrice: 101.15 },
      { id: "skin-6", bottles: 6, label: "Best Value", tag: "SAVE 20%", oneTimePrice: 209, subscribePrice: 177.65 },
    ],
    benefits: [
      { icon: "Shield", title: "Stops Itching", description: "Quercetin is nature's Benadryl — blocks histamine to stop itching at the source." },
      { icon: "Sparkle", title: "Heals Skin", description: "Omega-3 and omega-6 fatty acids rebuild the skin barrier and reduce redness and flaking." },
      { icon: "Virus", title: "Fights Allergies", description: "Probiotics strengthen gut immunity, which controls 70% of allergic responses." },
    ],
    ingredients: [
      { name: "Quercetin", amount: "200mg", description: "Nature's antihistamine. Blocks inflammatory responses that cause itching, redness, and hives.", color: "bg-pink-400 text-white" },
      { name: "Omega-3 Fish Oil", amount: "300mg", description: "Rebuilds the skin barrier, reduces flaking, and promotes a glossy coat.", color: "bg-blue-200" },
      { name: "Probiotics (5 Billion CFU)", amount: "5B CFU", description: "Strengthens gut immunity — where 70% of immune responses are regulated.", color: "bg-green-200" },
      { name: "Biotin (Vitamin B7)", amount: "500mcg", description: "Essential for healthy skin and coat growth. Reduces shedding and brittleness.", color: "bg-butter-yellow" },
      { name: "Colostrum", amount: "100mg", description: "Rich in antibodies that modulate immune response and reduce allergic overreaction.", color: "bg-amber-200" },
    ],
    stats: [
      { value: 86, suffix: "%", label: "reduction in scratching within 2 weeks" },
      { value: 91, suffix: "%", label: "improvement in coat quality" },
      { value: 78, suffix: "%", label: "fewer vet visits for skin issues" },
      { value: 93, suffix: "%", label: "of pet parents saw less shedding" },
    ],
    faqs: [
      { question: "Will this help with food allergies?", answer: "Yes! The probiotics and quercetin help manage food sensitivities by strengthening gut immunity and reducing inflammatory responses." },
      { question: "How soon will the scratching stop?", answer: "Most dogs show significant reduction in scratching within 7-14 days. Full skin healing and coat improvement takes 4-6 weeks." },
      { question: "Can I use this with medicated shampoo?", answer: "Absolutely. Our drops work from the inside, complementing any topical treatments your vet recommends." },
      { question: "Is this seasonal or year-round?", answer: "Both! Use during allergy season for flare-ups, or year-round for dogs with chronic skin issues." },
    ],
    testimonials: [
      { name: "Amanda C.", dogName: "Cooper", breed: "Bulldog", age: "5 years old", quote: "Cooper was scratching himself raw. After 10 days on Skin Drops, the redness faded and his fur started growing back. Life-saver.", rating: 5 },
      { name: "Brian N.", dogName: "Sadie", breed: "Labradoodle", age: "3 years old", quote: "Sadie's allergies had us at the vet monthly. Three months on these drops and we haven't been back once. Her coat is incredible now.", rating: 5 },
      { name: "Jessica H.", dogName: "Rex", breed: "Pit Bull", age: "6 years old", quote: "We tried everything for Rex's itchy skin. Prescription meds, special diets. These drops actually worked where everything else failed.", rating: 5 },
    ],
    dosageChart: [
      { weight: "Under 10 lbs", drops: "1 drop", example: "Chihuahua, Yorkie" },
      { weight: "10-25 lbs", drops: "2 drops", example: "Beagle, Corgi" },
      { weight: "25-50 lbs", drops: "3-4 drops", example: "Bulldog, Cocker Spaniel" },
      { weight: "50-75 lbs", drops: "5-6 drops", example: "Labrador, Golden Retriever" },
      { weight: "75-100 lbs", drops: "7-8 drops", example: "German Shepherd, Rottweiler" },
      { weight: "100+ lbs", drops: "9-10 drops", example: "Great Dane, Mastiff" },
    ],
    timeline: [
      { period: "Before", desc: "Constant scratching, hot spots, red belly, patchy fur" },
      { period: "Week 1", desc: "Scratching frequency drops noticeably, redness starts to fade" },
      { period: "Week 3", desc: "Skin clearing up, hot spots healing, fur growing back in patches" },
      { period: "Week 6+", desc: "Full coat restored — glossy, thick, and itch-free. Allergic reactions far less severe" },
    ],
    vetQuote: {
      quote: "Quercetin is a game-changer for allergic dogs. Combined with probiotics for gut-immune support, this addresses the root cause of allergies rather than just masking symptoms. I've seen dogs get off Apoquel with this approach.",
      name: "Dr. Anjali Patel, DVM, DACVD",
      title: "Veterinary Dermatologist · 14 years practice",
    },
    heroImage: "/images/shiny-coat-dog.jpg",
    lifestyleImages: ["/images/happy-dog-face.jpg", "/images/dog-nature.jpg", "/images/playful-puppy.jpg"],
    bottleImage: "/images/bottle-skin.webp",
    cardImage: "/images/card-skin.webp",
    galleryImages: ["/images/bottle-skin.webp", "/images/longevity-benefits.webp", "/images/dog-with-product.webp", "/images/longevity-ingredients.webp", "/images/vet-recommended.webp", "/images/how-to-use.webp"],
  },
  {
    slug: "digestive-drops",
    name: "Digestive / IBD Drops",
    tagline: "Happy gut, happy butt.",
    headline: "End the\nTummy Troubles",
    subheadline: "Probiotic + prebiotic + enzyme drops that fix digestion from the root cause.",
    description: "A powerful gut-healing formula with 10 billion CFU probiotics, digestive enzymes, and pumpkin fiber that stops diarrhea, reduces gas, and calms IBD flare-ups.",
    emoji: "🫄",
    sticker: "/stickers/seedling.svg",
    category: "dog",
    color: "bg-green-500",
    badgeText: "Gut Health Expert",
    howItWorks: "Probiotics repopulate healthy gut bacteria, enzymes break down food more efficiently, and prebiotic fiber feeds the good bacteria — restoring digestive balance from the inside.",
    bundles: [
      { id: "digest-1", bottles: 1, label: "Starter", oneTimePrice: 42, subscribePrice: 35.70 },
      { id: "digest-3", bottles: 3, label: "Most Popular", tag: "BEST SELLER", oneTimePrice: 115, subscribePrice: 97.75 },
      { id: "digest-6", bottles: 6, label: "Best Value", tag: "SAVE 21%", oneTimePrice: 199, subscribePrice: 169.15 },
    ],
    benefits: [
      { icon: "Stomach", title: "Calms IBD", description: "Probiotics and L-glutamine soothe inflamed intestines and reduce IBD flare-ups dramatically." },
      { icon: "Leaf", title: "Stops Diarrhea", description: "Pumpkin fiber firms stools while probiotics restore healthy gut bacteria balance." },
      { icon: "Smiley", title: "Reduces Gas & Bloating", description: "Digestive enzymes break down food efficiently so there's less fermentation and gas." },
    ],
    ingredients: [
      { name: "Probiotics (10 Billion CFU)", amount: "10B CFU", description: "10 targeted strains that repopulate healthy gut bacteria and crowd out harmful ones.", color: "bg-green-500 text-white" },
      { name: "Digestive Enzyme Blend", amount: "150mg", description: "Protease, lipase, and amylase break down protein, fat, and carbs for better absorption.", color: "bg-amber-200" },
      { name: "Pumpkin Fiber", amount: "200mg", description: "Soluble fiber that firms loose stools and feeds beneficial gut bacteria.", color: "bg-orange-200" },
      { name: "L-Glutamine", amount: "100mg", description: "Amino acid that repairs the intestinal lining — critical for dogs with IBD or leaky gut.", color: "bg-blue-200" },
      { name: "Ginger Root Extract", amount: "50mg", description: "Reduces nausea and soothes the digestive tract. Anti-inflammatory and antimicrobial.", color: "bg-butter-yellow" },
    ],
    stats: [
      { value: 89, suffix: "%", label: "improvement in stool quality within 5 days" },
      { value: 82, suffix: "%", label: "reduction in IBD flare-ups over 8 weeks" },
      { value: 94, suffix: "%", label: "less gas and bloating reported" },
      { value: 88, suffix: "%", label: "of pet parents noticed better appetite" },
    ],
    faqs: [
      { question: "Will this help with IBD?", answer: "Yes. L-Glutamine repairs the intestinal lining while probiotics restore balance. Most dogs with IBD see significant improvement in 2-4 weeks." },
      { question: "My dog has chronic diarrhea — will this work?", answer: "Absolutely. The pumpkin fiber firms stools while probiotics address the underlying bacterial imbalance causing the diarrhea." },
      { question: "Can I give this with prescription food?", answer: "Yes! Our drops complement prescription diets perfectly. The enzymes actually help your dog absorb more nutrients from their food." },
      { question: "Does this need refrigeration?", answer: "No. Our shelf-stable probiotic strains survive at room temperature. Just store away from direct sunlight." },
    ],
    testimonials: [
      { name: "Chris D.", dogName: "Oakley", breed: "Boxer", age: "4 years old", quote: "Oakley's IBD had us cleaning up accidents daily. Two weeks on Digestive Drops and his stools are solid. Our vet was shocked.", rating: 5 },
      { name: "Priya M.", dogName: "Nala", breed: "Pit Mix", age: "7 years old", quote: "Nala's gas could clear a room. Seriously. These drops fixed it in about 5 days. The whole family is grateful.", rating: 5 },
      { name: "Steve R.", dogName: "Tucker", breed: "Beagle", age: "9 years old", quote: "Tucker would vomit after every meal. Digestive Drops fixed his stomach issues completely. He actually enjoys eating again.", rating: 5 },
    ],
    dosageChart: [
      { weight: "Under 10 lbs", drops: "1-2 drops", example: "Chihuahua, Yorkie" },
      { weight: "10-25 lbs", drops: "2-3 drops", example: "Beagle, Corgi" },
      { weight: "25-50 lbs", drops: "3-5 drops", example: "Bulldog, Cocker Spaniel" },
      { weight: "50-75 lbs", drops: "5-7 drops", example: "Labrador, Golden Retriever" },
      { weight: "75-100 lbs", drops: "7-9 drops", example: "German Shepherd, Rottweiler" },
      { weight: "100+ lbs", drops: "9-12 drops", example: "Great Dane, Mastiff" },
    ],
    timeline: [
      { period: "Before", desc: "Frequent diarrhea, vomiting after meals, excessive gas, poor appetite" },
      { period: "Day 3-5", desc: "Stools firming up, gas significantly reduced, eating with more enthusiasm" },
      { period: "Week 2", desc: "Consistent solid stools, no more vomiting, normal appetite restored" },
      { period: "Week 6+", desc: "Gut fully rebalanced — regular digestion, healthy weight gain, zero flare-ups" },
    ],
    vetQuote: {
      quote: "For dogs with IBD or chronic GI issues, the combination of high-count probiotics and L-glutamine for gut lining repair is exactly what I recommend. This formula has the therapeutic doses that actually work.",
      name: "Dr. James Kowalski, DVM, DACVIM",
      title: "Veterinary Gastroenterologist · 18 years practice",
    },
    heroImage: "/images/dog-eating.jpg",
    lifestyleImages: ["/images/healthy-dog.jpg", "/images/dog-portrait.jpg", "/images/senior-dog.jpg"],
    bottleImage: "/images/bottle-digestive.webp",
    cardImage: "/images/card-digestive.webp",
    galleryImages: ["/images/bottle-digestive.webp", "/images/longevity-benefits.webp", "/images/dog-with-product.webp", "/images/vet-recommended.webp", "/images/trust-badges.webp", "/images/how-to-use.webp"],
  },
  {
    slug: "cat-urinary-drops",
    name: "Cat Urinary Health Drops",
    tagline: "Purrfect plumbing.",
    headline: "Keep Their\nUrinary Tract Happy",
    subheadline: "Cranberry + D-Mannose drops that prevent UTIs and support bladder health in cats.",
    description: "A feline-specific formula with cranberry extract, D-Mannose, and marshmallow root that prevents urinary crystals, fights UTIs, and keeps the urinary tract healthy.",
    emoji: "🐱",
    sticker: "/stickers/cat-face.svg",
    category: "cat",
    color: "bg-violet-400",
    badgeText: "Feline Formula",
    howItWorks: "D-Mannose prevents bacteria from sticking to the bladder wall (flushing them out naturally), while cranberry acidifies urine to prevent crystal formation. No antibiotics needed.",
    bundles: [
      { id: "cat-uri-1", bottles: 1, label: "Starter", oneTimePrice: 39, subscribePrice: 33.15 },
      { id: "cat-uri-3", bottles: 3, label: "Most Popular", tag: "BEST SELLER", oneTimePrice: 105, subscribePrice: 89.25 },
      { id: "cat-uri-6", bottles: 6, label: "Best Value", tag: "SAVE 23%", oneTimePrice: 179, subscribePrice: 152.15 },
    ],
    benefits: [
      { icon: "Drop", title: "Prevents UTIs", description: "D-Mannose stops bacteria from sticking to bladder walls. Natural UTI prevention without antibiotics." },
      { icon: "Shield", title: "Dissolves Crystals", description: "Cranberry acidifies urine to prevent and dissolve struvite crystals — the #1 cause of blockages." },
      { icon: "Heart", title: "Soothes Bladder", description: "Marshmallow root coats and soothes irritated bladder tissue for immediate comfort." },
    ],
    ingredients: [
      { name: "Cranberry Extract (36:1)", amount: "200mg", description: "Concentrated cranberry that acidifies urine and prevents bacterial adhesion.", color: "bg-violet-400 text-white" },
      { name: "D-Mannose", amount: "150mg", description: "Simple sugar that prevents E. coli from attaching to bladder walls. Clinically proven UTI prevention.", color: "bg-pink-200" },
      { name: "Marshmallow Root", amount: "100mg", description: "Mucilaginous herb that coats and soothes irritated urinary tract tissue.", color: "bg-amber-100" },
      { name: "N-Acetyl Glucosamine", amount: "75mg", description: "Rebuilds the protective GAG layer of the bladder lining. Essential for cats with FLUTD.", color: "bg-blue-200" },
      { name: "Corn Silk Extract", amount: "50mg", description: "Natural diuretic that increases urine flow, flushing bacteria and crystals.", color: "bg-butter-yellow" },
    ],
    stats: [
      { value: 87, suffix: "%", label: "reduction in UTI recurrence" },
      { value: 91, suffix: "%", label: "fewer emergency vet visits for urinary issues" },
      { value: 83, suffix: "%", label: "improvement in litter box habits" },
      { value: 95, suffix: "%", label: "of cat parents would recommend" },
    ],
    faqs: [
      { question: "My cat won't take drops — how do I give this?", answer: "Mix into wet food or tuna water. The drops are tasteless and odorless. Most cats don't notice at all." },
      { question: "Can this prevent crystals?", answer: "Yes! Cranberry acidifies urine which helps prevent struvite crystal formation — the most common type in cats." },
      { question: "Is this safe for male cats?", answer: "Absolutely, and especially important for them. Male cats are more prone to urinary blockages. This is a great preventive." },
      { question: "Can I use this alongside prescription urinary food?", answer: "Yes! Our drops complement prescription diets. The combination provides the best protection." },
    ],
    testimonials: [
      { name: "Nicole B.", dogName: "Whiskers", breed: "Tabby Cat", age: "6 years old", quote: "Whiskers had 3 UTIs in one year. Since starting these drops 8 months ago — zero. Zero UTIs. I'm a convert.", rating: 5 },
      { name: "Alex T.", dogName: "Oliver", breed: "Persian Cat", age: "4 years old", quote: "Oliver had a $3,000 emergency for a urinary blockage. These drops are cheap insurance. He's been healthy for 6 months straight.", rating: 5 },
      { name: "Maria G.", dogName: "Luna", breed: "Siamese Mix", age: "8 years old", quote: "Luna was peeing outside the box constantly. Vet said it was urinary irritation. Two weeks on these drops and she's back to normal.", rating: 5 },
    ],
    dosageChart: [
      { weight: "Under 5 lbs", drops: "1 drop", example: "Kitten, Small cat" },
      { weight: "5-8 lbs", drops: "1-2 drops", example: "Siamese, Abyssinian" },
      { weight: "8-12 lbs", drops: "2-3 drops", example: "Domestic Shorthair, Tabby" },
      { weight: "12-16 lbs", drops: "3-4 drops", example: "Persian, British Shorthair" },
      { weight: "16+ lbs", drops: "4-5 drops", example: "Maine Coon, Ragdoll" },
    ],
    timeline: [
      { period: "Before", desc: "Straining in litter box, peeing outside the box, blood in urine, frequent vet visits" },
      { period: "Week 1", desc: "More comfortable urination, less time straining, using litter box consistently" },
      { period: "Week 3", desc: "No more blood, normal urination patterns, visibly less stressed around litter box" },
      { period: "Month 2+", desc: "Zero UTI recurrence — healthy, happy cat with normal urinary function" },
    ],
    vetQuote: {
      quote: "D-Mannose and cranberry extract are the most effective natural prevention for feline UTIs. This formula also includes N-Acetyl Glucosamine for bladder lining repair, which is critical for cats with FLUTD. Smart formulation.",
      name: "Dr. Emily Watanabe, DVM, DABVP (Feline)",
      title: "Board-Certified Feline Specialist · 11 years practice",
    },
    heroImage: "/images/cat-portrait.jpg",
    lifestyleImages: ["/images/cat-relaxed.jpg", "/images/supplement.jpg", "/images/cat-portrait.jpg"],
    bottleImage: "/images/bottle-cat-urinary.webp",
    cardImage: "/images/card-cat-urinary.webp",
    galleryImages: ["/images/bottle-cat-urinary.webp", "/images/longevity-benefits.webp", "/images/dog-with-product.webp", "/images/vet-recommended.webp", "/images/longevity-ingredients.webp", "/images/trust-badges.webp"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: "dog" | "cat"): Product[] {
  return products.filter((p) => p.category === category);
}

// ─── General site FAQs ─────────────────────────────────────
export const generalFaqs: FAQ[] = [
  { question: "Are Zoomies drops safe?", answer: "All our formulas are vet-approved, third-party tested, and manufactured in GMP-certified facilities. We use only natural, research-backed ingredients." },
  { question: "How do drops work vs pills?", answer: "Drops absorb faster than pills (no hard shell to break down), are easier to give (just mix in food), and allow precise dosing by weight. No wrestling matches required." },
  { question: "Can I cancel my subscription anytime?", answer: "Yes, 100%. No contracts, no fees. Pause, skip, or cancel anytime from your account or by emailing us." },
  { question: "What's your return policy?", answer: "90-day money-back guarantee on all products. If your pet doesn't love it, we'll refund every penny. No questions asked." },
  { question: "Do you ship internationally?", answer: "Currently we ship within the US and Canada. International shipping is coming soon!" },
  { question: "Can I give my pet multiple Zoomies products?", answer: "Yes! Our products are designed to work together safely. Many pet parents combine Longevity + Joint or Longevity + Calming drops." },
];
