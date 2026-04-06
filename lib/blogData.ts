import {
  FaHeart,
  FaShieldAlt,
  FaTooth,
  FaFlask,
  FaPaw,
  FaBone,
  FaSeedling,
} from "react-icons/fa";
import { MdSpa, MdEmergency } from "react-icons/md";

/* ─── Brand palette ─── */
export const C = {
  green: "#5C6A47",
  greenDark: "#404931",
  greenDeep: "#303725",
  beige: "#D2B48C",
  beigeLt: "#E8D5B7",
  cream: "#F5EDE0",
  navy: "#1E2A1E",
};

/* ─── Types ─── */

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  categoryLabel: string;
  categoryIcon: React.ComponentType<{ className?: string }>;
  author: BlogAuthor;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  tags: string[];
  /** Each string is a paragraph. Strings starting with "## " are rendered as h2 headings. */
  content: string[];
}

/* ─── Authors ─── */

const A = {
  sarah: { name: "Dr. Sarah Kamau", role: "Founder & Lead Vet", avatar: "/team/sarah.jpg" },
  joseph: { name: "Dr. Joseph Otieno", role: "Senior Vet Surgeon", avatar: "/team/joseph.jpg" },
  amina: { name: "Dr. Amina Wako", role: "Small Animal Specialist", avatar: "/team/amina.jpg" },
  kevin: { name: "Dr. Kevin Mwangi", role: "Large Animal Vet", avatar: "/team/kevin.jpg" },
  brian: { name: "Brian Kiprop", role: "Grooming Specialist", avatar: "/team/brian.jpg" },
};

/* ─── Categories ─── */

export const CATEGORIES = [
  { key: "all", label: "All posts" },
  { key: "pet-health", label: "Pet Health" },
  { key: "nutrition", label: "Nutrition" },
  { key: "grooming", label: "Grooming" },
  { key: "puppy-kitten", label: "Puppies & Kittens" },
  { key: "emergency", label: "Emergency" },
  { key: "livestock", label: "Livestock" },
  { key: "clinic-news", label: "Clinic News" },
];

/* ─── Posts ─── */

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "complete-puppy-vaccination-guide-kenya",
    title: "The Complete Puppy Vaccination Guide for Kenyan Pet Owners",
    excerpt: "Everything you need to know about your puppy's first vaccinations — what's given, when, and why it matters in Kenya's disease environment.",
    coverImage: "/blog/puppy-vaccine.jpg",
    category: "puppy-kitten",
    categoryLabel: "Puppies & Kittens",
    categoryIcon: FaPaw,
    author: A.sarah,
    publishedAt: "March 28, 2026",
    readTime: "8 min read",
    featured: true,
    tags: ["vaccinations", "puppies", "prevention", "parvovirus", "rabies"],
    content: [
      "Bringing a new puppy home is one of life's great joys — but it also comes with a critical responsibility: making sure your puppy is properly vaccinated before their immune system faces the real world. In Kenya, where parvovirus and distemper are still common, vaccination isn't optional. It's life-saving.",
      "## When should vaccinations start?",
      "Puppies receive maternal antibodies through their mother's milk. These provide temporary protection but also interfere with vaccine efficacy — that's why we give multiple doses spaced 3–4 weeks apart rather than one big shot.",
      "The standard schedule: first DHPP at 6–8 weeks, second at 10–12 weeks, third at 14–16 weeks, and rabies at 12 weeks or older. Annual boosters follow for life.",
      "## Core vs. lifestyle vaccines",
      "Core vaccines (DHPP + rabies) are given to every puppy regardless of lifestyle. Lifestyle vaccines — kennel cough (Bordetella), leptospirosis — are recommended based on risk. Dogs that board, visit groomers, or frequent dog parks benefit from kennel cough protection.",
      "## Why parvovirus is so dangerous in Nairobi",
      "Parvovirus survives in soil for years and resists most household disinfectants. Unvaccinated puppies contract it by sniffing contaminated ground or faeces. It causes severe bloody diarrhoea, vomiting, and dehydration with over 90% mortality without treatment. We see cases every single week — almost all in unvaccinated puppies.",
      "The tragedy is that it's almost entirely preventable with a KSh 800 vaccine.",
      "## Rabies: a legal requirement",
      "Every dog in Kenya must be vaccinated by 3 months of age. Rabies is 100% fatal once symptoms appear — in dogs and humans. We issue official certificates for county licensing, travel, and boarding.",
      "## Our advice",
      "Start at 6–8 weeks. Don't skip boosters. Keep your puppy away from public areas until two weeks after the final dose. Let us set up SMS reminders so you never miss a due date.",
    ],
  },
  {
    slug: "5-signs-your-dog-needs-dental-care",
    title: "5 Signs Your Dog Needs a Dental Check-Up (Most Owners Miss #3)",
    excerpt: "Bad breath isn't normal. Neither is a dog that suddenly stops chewing toys. Here are the warning signs of dental disease.",
    coverImage: "/blog/dog-dental.jpg",
    category: "pet-health",
    categoryLabel: "Pet Health",
    categoryIcon: FaTooth,
    author: A.joseph,
    publishedAt: "March 20, 2026",
    readTime: "6 min read",
    featured: true,
    tags: ["dental", "dogs", "prevention", "oral health"],
    content: [
      "Over 80% of dogs over three have some degree of periodontal disease — yet it's one of the most overlooked health issues. Most owners assume bad breath is just 'a dog thing.' It's not. It's a sign of infection.",
      "## 1. Persistent bad breath",
      "A foul smell that's getting worse indicates bacterial overgrowth, tartar, or gum infection. If you can smell it across the room, it's overdue for attention.",
      "## 2. Visible tartar or discolouration",
      "Lift your dog's lip and check the back teeth. Yellow or brown build-up along the gumline is tartar — hardened plaque that only professional ultrasonic scaling can remove.",
      "## 3. Dropping food or chewing on one side",
      "This is the one most owners miss. Dogs hide pain brilliantly. If your dog eats more slowly, drops kibble, or favours one side — a cracked tooth or abscess is likely.",
      "## 4. Swollen or bleeding gums",
      "Red, puffy, or bleeding gums mean gingivitis. Caught early, it's reversible. Left alone, it destroys bone and causes tooth loss.",
      "## 5. Pawing at the face",
      "Flinching when touched around the muzzle, avoiding chew toys, or pawing at the mouth all indicate oral pain.",
      "## What we do",
      "A dental procedure under anaesthesia includes ultrasonic scaling, polishing, full-mouth X-rays, and extractions if needed. Your dog goes home the same day, usually eating soft food comfortably within 24 hours.",
      "## Prevention is cheaper",
      "A cleaning costs KSh 8,000–12,000. Advanced disease with extractions: KSh 20,000+. Daily brushing and annual dental exams are the cheapest insurance you can buy.",
    ],
  },
  {
    slug: "what-to-feed-your-cat-kenya",
    title: "What Should You Actually Feed Your Cat? A Vet's Honest Guide",
    excerpt: "Dry food, wet food, raw diet, or home-cooked? Practical, Kenya-specific nutrition advice for cats — no brand sponsorships.",
    coverImage: "/blog/cat-nutrition.jpg",
    category: "nutrition",
    categoryLabel: "Nutrition",
    categoryIcon: FaBone,
    author: A.amina,
    publishedAt: "March 12, 2026",
    readTime: "10 min read",
    tags: ["nutrition", "cats", "diet", "weight management"],
    content: [
      "Walk into any Nairobi pet shop and you'll find dozens of cat food brands making bold claims. As a vet who sees the consequences of both overfeeding and underfeeding daily, here's what actually matters.",
      "## Cats are obligate carnivores",
      "They need animal-sourced protein — specifically taurine, arginine, and arachidonic acid found in meat, not plants. A vegan cat diet causes serious health problems.",
      "## Dry vs. wet food",
      "Both can work. Kibble is convenient and helps dental health. Wet food provides hydration — critical because cats have a low thirst drive and are prone to kidney and urinary issues. Our recommendation: primarily wet food or a mix, with fresh water always available.",
      "## Portion control",
      "Overfeeding is the #1 nutrition problem we see. An average indoor cat needs 200–250 calories per day. Weigh portions. If you can't feel your cat's ribs easily, they're likely overweight.",
      "## Raw and home-cooked diets",
      "Raw diets carry Salmonella and E. coli risks for your cat and family. Home-cooked diets must be formulated with a veterinary nutritionist — most we see are deficient in taurine, calcium, or fatty acids.",
      "## Brands in Kenya",
      "We're not sponsored. Look for AAFCO or FEDIAF standards on the label. Royal Canin, Hill's, and Purina Pro Plan have solid feeding trial data. Local brands can work — check ingredients and guaranteed analysis.",
      "## Three rules",
      "Feed for life stage (kitten, adult, senior). Weigh portions — don't eyeball. Set meal times instead of free-feeding. These three habits prevent most nutrition problems we treat.",
    ],
  },
  {
    slug: "tick-and-flea-prevention-nairobi",
    title: "Ticks and Fleas in Nairobi: A Year-Round Battle Plan",
    excerpt: "Nairobi's warm climate means parasites don't take a season off. Here's how to protect your pets with products that actually work.",
    coverImage: "/blog/tick-flea.jpg",
    category: "pet-health",
    categoryLabel: "Pet Health",
    categoryIcon: FaShieldAlt,
    author: A.sarah,
    publishedAt: "February 28, 2026",
    readTime: "7 min read",
    tags: ["parasites", "ticks", "fleas", "prevention", "dogs", "cats"],
    content: [
      "Kenya's warm, humid conditions mean ticks and fleas breed continuously — there's no winter die-off. And they're not just a nuisance. They transmit serious diseases.",
      "## Why ticks are dangerous",
      "Brown dog ticks transmit Ehrlichia (tick fever) and Babesia — both cause anaemia, fever, and can be fatal. We diagnose tick-borne disease almost daily.",
      "## Why fleas matter",
      "Fleas cause allergic dermatitis (intense itching from a single bite), transmit tapeworms, and in severe infestations, cause anaemia in puppies and kittens.",
      "## What works",
      "Monthly oral or topical products: NexGard or Bravecto (oral, dogs — 1–3 month protection), Frontline Plus (topical, dogs and cats), Seresto collars (8 months). Over-the-counter supermarket products are generally less effective.",
      "## Critical warning",
      "Never use dog tick products on cats. Permethrin-based spot-ons are highly toxic to cats and can be fatal.",
      "## Treating an infestation",
      "Treat the pet, wash all bedding on hot, vacuum thoroughly, spray the home environment, and repeat in 2 weeks to break the flea lifecycle. Treat ALL pets simultaneously.",
      "## Bottom line",
      "Monthly prevention, year-round, every pet. It costs less than treating a single case of tick fever.",
    ],
  },
  {
    slug: "when-to-rush-your-pet-to-emergency",
    title: "When Should You Rush Your Pet to the Emergency Vet?",
    excerpt: "Not every problem is an emergency — but some are. How to tell the difference, and what to do in the critical first minutes.",
    coverImage: "/blog/pet-emergency.jpg",
    category: "emergency",
    categoryLabel: "Emergency",
    categoryIcon: MdEmergency,
    author: A.joseph,
    publishedAt: "February 15, 2026",
    readTime: "5 min read",
    tags: ["emergency", "first aid", "poisoning", "trauma"],
    content: [
      "I see two kinds of cases: pets that should have come in hours earlier, and pets brought in for things that could wait. Here's a guide.",
      "## Rush immediately if:",
      "Hit by a car or significant trauma. Struggling to breathe or open-mouth breathing (especially cats). Ingested something toxic — chocolate, rat poison, medications, lilies, xylitol, antifreeze. Seizure lasting more than 2 minutes or multiple seizures.",
      "Cannot urinate — especially male cats (fatal within 24–48 hours). Bloated hard abdomen with unproductive retching (possible GDV in large dogs). Collapsing, sudden paralysis, or profuse unstoppable bleeding.",
      "## Can wait for morning:",
      "Mild vomiting or diarrhoea without blood. Small non-bleeding wound. Mild limping with some weight-bearing. Appetite loss under 24 hours in an alert adult pet.",
      "## First minutes",
      "Stay calm. Call +254 700 000 000. Describe what's happening. Keep your pet warm and still. Don't give medications unless the vet says so.",
      "## When in doubt",
      "Call. We'd always rather reassure you than have you wait too long with a real emergency. There are no stupid questions at 2 AM.",
    ],
  },
  {
    slug: "how-often-should-you-groom-your-dog",
    title: "How Often Should You Groom Your Dog? A Breed-by-Breed Guide",
    excerpt: "A Shih Tzu and a Labrador have wildly different grooming needs. Here's a practical schedule by coat type.",
    coverImage: "/blog/dog-grooming.jpg",
    category: "grooming",
    categoryLabel: "Grooming",
    categoryIcon: MdSpa,
    author: A.brian,
    publishedAt: "February 5, 2026",
    readTime: "6 min read",
    tags: ["grooming", "coat care", "breeds", "skin health"],
    content: [
      "\"How often should I bring my dog in?\" — it depends entirely on coat type, lifestyle, and skin condition.",
      "## Short-coated (Lab, Rottweiler, Boerboel)",
      "Professional grooming every 8–12 weeks. Bath, de-shed, nail clip, ear clean. Brush weekly at home.",
      "## Medium-coated (German Shepherd, Golden Retriever)",
      "Every 6–8 weeks. Heavy shedders prone to matting behind ears and belly. Brush 2–3 times weekly at home.",
      "## Long-coated (Shih Tzu, Maltese, Poodle)",
      "Every 4–6 weeks, no exceptions. Coats grow continuously and mat quickly. Skipped sessions lead to painful shaving.",
      "## Wire-coated (Terriers, Schnauzers)",
      "Hand-stripping or clipping every 6–8 weeks to maintain texture.",
      "## Beyond the coat",
      "Every dog needs nail clipping every 3–4 weeks, ear cleaning monthly (especially floppy ears), and anal gland expression as needed (scooting, licking, fishy odour).",
      "## When in doubt",
      "Come every 6 weeks. Our groomer will assess and recommend. And please don't wait until the coat is matted — de-matting is painful and avoidable.",
    ],
  },
  {
    slug: "dairy-cattle-health-tips-kiambu",
    title: "5 Health Tips Every Dairy Farmer in Kiambu Should Know",
    excerpt: "From mastitis prevention to deworming schedules — practical advice for healthier cows and better milk yields.",
    coverImage: "/blog/dairy-farm.jpg",
    category: "livestock",
    categoryLabel: "Livestock",
    categoryIcon: FaSeedling,
    author: A.kevin,
    publishedAt: "January 25, 2026",
    readTime: "7 min read",
    tags: ["livestock", "dairy", "cattle", "farm", "Kiambu"],
    content: [
      "We visit dairy farms across Kiambu weekly. Here are the five practices that separate thriving farms from struggling ones.",
      "## 1. Prevent mastitis — don't just treat it",
      "Clean dry bedding, teat dipping, proper milking technique, treating teat injuries immediately. A clinical case costs KSh 5,000–15,000. Prevention costs a fraction.",
      "## 2. Deworm on schedule",
      "Adults every 3–4 months, calves every 6–8 weeks until 12 months. Rotate drug classes (albendazole, ivermectin, levamisole) to prevent resistance.",
      "## 3. Vaccinate against ECF",
      "East Coast Fever kills thousands of cattle in Central Kenya annually. The ITM vaccine works. Also vaccinate against FMD, Lumpy Skin Disease, and Blackquarter.",
      "## 4. Get early pregnancy diagnoses",
      "Knowing which cows are pregnant allows proper feeding, drying off, and calving preparation. We confirm by palpation from 6 weeks or ultrasound from 28 days.",
      "## 5. Build a relationship with your vet",
      "A vet who visits regularly knows your herd, spots problems early, and responds faster in emergencies. We offer quarterly herd health packages.",
    ],
  },
  {
    slug: "new-ultrasound-machine-announcement",
    title: "We've Upgraded Our Ultrasound — Here's What It Means for Your Pet",
    excerpt: "Our new high-resolution machine delivers sharper imaging, faster diagnoses, and earlier detection — at the same price.",
    coverImage: "/blog/new-ultrasound.jpg",
    category: "clinic-news",
    categoryLabel: "Clinic News",
    categoryIcon: FaFlask,
    author: A.sarah,
    publishedAt: "January 10, 2026",
    readTime: "4 min read",
    tags: ["clinic news", "diagnostics", "ultrasound", "equipment"],
    content: [
      "We've invested in a new high-resolution ultrasound machine — a significant upgrade that directly benefits your pet.",
      "## What's new",
      "Sharper images, better tissue differentiation, earlier pregnancy detection (21 days vs. 28), and more precise needle biopsy guidance.",
      "## Why it matters",
      "Earlier and more accurate diagnoses. Small masses, subtle cardiac changes, and tiny bladder stones the old machine might have missed are now visible.",
      "## Same price",
      "Ultrasound pricing is unchanged — KSh 4,000 abdominal, KSh 5,000 cardiac. Equipment investment is our responsibility, not yours.",
      "## When to consider ultrasound",
      "Abdominal pain or swelling, suspected foreign bodies, pregnancy confirmation, heart murmur investigation, urinary issues, liver or kidney monitoring, and pre-surgical planning. Ask us at your next visit.",
    ],
  },
];

/* ─── Helpers ─── */

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return BLOG_POSTS.slice(0, count);
  return BLOG_POSTS
    .filter((p) => p.slug !== currentSlug && (p.category === current.category || p.tags.some((t) => current.tags.includes(t))))
    .slice(0, count);
}