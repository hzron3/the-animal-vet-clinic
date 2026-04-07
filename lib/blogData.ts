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

/* ─── Helper for images ─── */
const IMG = (name: string) => `/gallery/${name}`;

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
    excerpt: "Everything you need to know about your puppy's first vaccinations.",
    coverImage: IMG("vaccinations-deworming.jpg"),
    category: "puppy-kitten",
    categoryLabel: "Puppies & Kittens",
    categoryIcon: FaPaw,
    author: A.sarah,
    publishedAt: "March 28, 2026",
    readTime: "8 min read",
    featured: true,
    tags: ["vaccinations", "puppies"],
    content: [
      "Bringing a new puppy home is one of life's great joys — but it also comes with real responsibility. In Kenya, where diseases like parvovirus, distemper, and rabies remain genuine threats to unvaccinated dogs, getting your puppy's vaccination schedule right from the very beginning can be the difference between a long, healthy life and a heartbreaking loss in the first few months.",
      "Puppies are born with some passive immunity passed on through their mother's colostrum — the first milk produced after birth. This maternal immunity offers short-term protection but fades rapidly between six and twelve weeks of age. This window is when puppies are most vulnerable, and it is exactly when the core vaccination series should begin.",
      "The standard puppy vaccination protocol we follow at our clinic starts at six to eight weeks with a combination vaccine covering distemper, hepatitis, parvovirus, and parainfluenza — commonly referred to as DHPPi. A booster is given at ten to twelve weeks, and again at fourteen to sixteen weeks. This three-dose series ensures that even puppies whose maternal antibodies interfered with the first dose will still build lasting immunity by the final shot.",
      "Rabies vaccination is given as a single dose at twelve weeks or older and is legally required in Kenya under the Rabies Act. We strongly recommend not delaying this beyond fourteen weeks. Rabies is a fatal zoonotic disease — meaning it can pass from animals to humans — and Nairobi's relatively dense population of both people and stray dogs makes this vaccine non-negotiable.",
      "Beyond the core vaccines, we also recommend kennel cough (Bordetella) vaccination for puppies that will attend dog parks, training classes, or boarding facilities. Leptospirosis is another important one for dogs in Nairobi, particularly those in areas with open drainage or exposure to rodents. Your vet will assess your puppy's lifestyle and advise on which additional vaccines make sense.",
      "Deworming should always run alongside your vaccination schedule. Most puppies are born with roundworms passed in utero, and deworming at two, four, six, and eight weeks — then monthly until six months of age — is standard practice. We also screen for external parasites at every vaccine visit, since ticks and fleas can compromise a young puppy's immune response.",
      "After the initial puppy series is complete, your dog will need annual or triennial boosters depending on the specific vaccine. Rabies boosters in Kenya are typically recommended every one to three years. Your vet will provide a personalised vaccination card that records every dose given — keep this safe, as boarding kennels, groomers, and some parks will ask to see it.",
      "If you adopted your puppy and are unsure of its vaccination history, do not worry. We can run a titre test to check existing antibody levels, or simply restart the series to be safe. It is always better to vaccinate a puppy that may have already had a shot than to leave a gap in protection. Book your puppy's first wellness visit as soon as possible — the earlier we start, the better.",
    ],
  },
  {
    slug: "5-signs-your-dog-needs-dental-care",
    title: "5 Signs Your Dog Needs a Dental Check-Up",
    excerpt: "Bad breath isn't normal.",
    coverImage: IMG("dental-care-1.jpg"),
    category: "pet-health",
    categoryLabel: "Pet Health",
    categoryIcon: FaTooth,
    author: A.joseph,
    publishedAt: "March 20, 2026",
    readTime: "6 min read",
    featured: true,
    tags: ["dental", "dogs"],
    content: [
      "Most dog owners accept bad breath as an unavoidable fact of life with a canine companion. It is not. Persistent foul odour from your dog's mouth is almost always a sign of underlying dental disease — and dental disease, left untreated, is one of the most common causes of chronic pain and systemic illness in dogs over three years of age.",
      "The first and most obvious sign to watch for is halitosis — breath that smells distinctly rotten or fishy rather than simply like a dog's normal mouth. This odour is caused by the bacteria that colonise plaque and tartar on the teeth. As bacteria multiply below the gumline, they release sulphur compounds and trigger an inflammatory response in the gum tissue. What you are smelling is active infection.",
      "The second sign is yellow or brown discolouration along the gumline. Healthy dog teeth should be white to light yellow with pale pink gums sitting snugly against the tooth. When you see a dark band of calculus — mineralised plaque — running along where the tooth meets the gum, that is tartar build-up that no amount of brushing at home will remove. Only a professional dental scale and polish under anaesthesia can clear it.",
      "Third, watch for changes in how your dog eats. A dog dropping food from its mouth, chewing only on one side, showing reluctance to eat dry kibble, or suddenly preferring soft food is very likely experiencing tooth pain. Dogs rarely show pain overtly — they are hardwired to hide vulnerability — so behavioural changes around food are one of the clearest signals that something is wrong inside the mouth.",
      "Fourth, look for swelling around the jaw or face. A tooth root abscess — a pocket of infection at the base of a tooth — can cause visible swelling on the cheek or below the eye, particularly when it involves the upper carnassial tooth (the large molar-like tooth on the upper jaw). These abscesses are extremely painful and can erode into the nasal cavity or surrounding bone if not treated promptly.",
      "Fifth, check for bleeding or receding gums. A small amount of blood when you press gently on the gum margin, or gums that have pulled away from the teeth to expose sensitive root surfaces, indicates periodontitis — active destruction of the structures supporting the tooth. At this stage, some teeth may already be loose and will need extraction to relieve pain and stop the spread of infection.",
      "The good news is that dental disease is largely preventable. Daily brushing with a dog-safe toothpaste, dental chews approved by the Veterinary Oral Health Council, and annual professional cleanings are the gold standard of canine oral care. For dogs already showing any of these five signs, the first step is a thorough oral examination under sedation so we can accurately chart the damage and create a treatment plan. Your dog cannot tell you their teeth hurt — but the signs are there if you know what to look for.",
    ],
  },
  {
    slug: "what-to-feed-your-cat-kenya",
    title: "What Should You Feed Your Cat?",
    excerpt: "Dry, wet, or raw?",
    coverImage: IMG("dog-nutrition.jpg"),
    category: "nutrition",
    categoryLabel: "Nutrition",
    categoryIcon: FaBone,
    author: A.amina,
    publishedAt: "March 12, 2026",
    readTime: "10 min read",
    tags: ["nutrition", "cats"],
    content: [
      "Cats are obligate carnivores — a biological fact that shapes every nutritional decision you will make for your feline companion. Unlike dogs, who are omnivores and can extract nutrition from a variety of plant and animal sources, cats have evolved to derive all of their essential nutrients from animal tissue. Understanding this underpins every recommendation in this guide.",
      "The dry versus wet debate is one of the most common questions we hear at the clinic. Dry kibble is convenient, cost-effective, and has a long shelf life — all genuine advantages for busy Nairobi households. However, cats fed exclusively on dry food consume significantly less water than they need, because in the wild a cat's primary water source is the moisture in its prey. Chronic mild dehydration is strongly associated with urinary tract disease, crystal formation, and kidney problems in cats, conditions we see with distressing frequency.",
      "Wet food, whether canned or in pouches, typically contains between 70 and 80 percent moisture and much more closely mirrors the water content of a cat's natural prey. We recommend that wet food form the foundation of most cats' diets, with dry food used as a supplement or for free-choice grazing if your cat prefers it. If your cat will only eat dry food, ensuring fresh water is always available — and considering a pet water fountain, which many cats find more appealing than still water — becomes even more important.",
      "Raw feeding has grown in popularity in Kenya over the past few years. A properly balanced raw diet can be excellent for cats — high protein, high moisture, biologically appropriate. The risks, however, are real. Raw meat, particularly chicken, can carry Salmonella and Campylobacter. Cats can harbour these bacteria without showing symptoms while passing them to human household members, especially children and immunocompromised adults. If you choose to feed raw, purchase from reputable, hygienic sources, handle carefully, and supplement correctly — raw meat alone is not a complete diet.",
      "Protein quality matters more than protein quantity. Look for a named animal protein — chicken, beef, tuna, lamb — as the first ingredient on any cat food label. Avoid foods where corn, wheat, or soy appear in the first three ingredients, as cats digest plant proteins poorly and these fillers can trigger food sensitivities. Cats also have a uniquely high requirement for taurine, an amino acid found only in animal tissue; taurine deficiency causes irreversible heart disease and blindness, so always choose foods labelled as complete and balanced.",
      "Life stage matters enormously. Kittens need higher caloric density and elevated levels of protein, calcium, and phosphorus to support rapid growth — adult food is not appropriate for cats under twelve months. Senior cats (over seven years) often benefit from increased protein to maintain muscle mass, restricted phosphorus to support kidney health, and sometimes a prescription diet if chronic kidney disease has been diagnosed. Pregnant and nursing queens have the highest caloric demands of any life stage and should be fed kitten-formulated food throughout.",
      "Portion control is something many cat owners underestimate. Indoor cats in particular lead relatively sedentary lives, and obesity is one of the most common preventable conditions we treat. An overweight cat is at significantly higher risk of diabetes, joint disease, and hepatic lipidosis — a life-threatening liver condition. Feed measured portions twice daily rather than free-feeding dry food, and assess your cat's body condition score at home every month: you should be able to feel the ribs easily without pressing hard, and there should be a visible waist when viewed from above.",
      "If you are ever uncertain about your cat's diet, bring them in for a nutritional consultation. We will assess body weight, coat condition, hydration status, and any ongoing health concerns, and give you a specific feeding plan suited to your cat's individual needs. Good nutrition is the foundation of a long, healthy life — and with cats, the right diet can add years.",
    ],
  },
  {
    slug: "tick-and-flea-prevention-nairobi",
    title: "Ticks and Fleas in Nairobi",
    excerpt: "Year-round parasite control.",
    coverImage: IMG("pet-care.jpg"),
    category: "pet-health",
    categoryLabel: "Pet Health",
    categoryIcon: FaShieldAlt,
    author: A.sarah,
    publishedAt: "February 28, 2026",
    readTime: "7 min read",
    tags: ["ticks", "fleas"],
    content: [
      "Nairobi's climate is a parasite's dream. With two rainy seasons, relatively mild temperatures year-round, and a mix of urban green spaces, suburban gardens, and peri-urban farmland, ticks and fleas thrive in every corner of the city. Unlike pet owners in colder climates who get a natural winter break from parasite pressure, Nairobi pet owners need to maintain protection every single month of the year.",
      "The most common tick species we encounter in Nairobi is the brown dog tick (Rhipicephalus sanguineus), which is responsible for transmitting ehrlichiosis and babesiosis — two serious, potentially fatal blood diseases in dogs. Ehrlichiosis causes fever, lethargy, and bleeding disorders; babesiosis destroys red blood cells and can kill an untreated dog within days. Both diseases are treatable if caught early, but prevention is far easier and cheaper than treatment.",
      "Fleas, while less immediately life-threatening than ticks, cause their own cascade of problems. A single flea can bite a pet hundreds of times per day, and dogs and cats with flea allergy dermatitis react to flea saliva with intense, maddening itching. Secondary skin infections from self-trauma are extremely common. Fleas also serve as intermediate hosts for tapeworms — so a flea infestation often means a tapeworm infestation too, even if you never see a flea on your pet.",
      "For tick prevention, the most effective modern options are systemic isoxazoline products — oral tablets or chewables with active ingredients like afoxolaner, fluralaner, or sarolaner. These work by entering the pet's bloodstream and killing any tick that bites within hours, before disease transmission can occur. They provide reliable protection for one to three months per dose and are far more effective than topical spot-on products in pets that swim or are bathed frequently.",
      "Topical spot-on products containing permethrin (for dogs only — never use permethrin on cats, as it is highly toxic to them) or fipronil offer good protection for dogs that do not get wet regularly. For cats, fipronil-based spot-ons or oral products containing spinosad or selamectin are appropriate. Flea collars have improved significantly in recent years — the newer generation, such as those containing flumethrin and imidacloprid, provide genuine eight-month protection and are worth considering for high-risk households.",
      "Environmental control is just as important as treating the pet. Fleas spend only about five percent of their life cycle on the animal — the remaining ninety-five percent (eggs, larvae, and pupae) are in your home environment, concentrated in carpets, bedding, cracks in flooring, and upholstered furniture. Washing all pet bedding at 60°C weekly, vacuuming daily during an active infestation, and using a household insecticide spray containing an insect growth regulator are all necessary steps to break the flea life cycle.",
      "Bring your pet in for a parasite check if you notice excessive scratching, hair loss, small black specks (flea dirt) in the coat, pale gums, lethargy, or any small lumps on the skin where a tick may have embedded. We can also advise on the right parasite prevention protocol for your pet's specific lifestyle, size, and health status. There is no universal best product — the right choice depends on your pet, your household, and how much outdoor exposure they have.",
    ],
  },
  {
    slug: "when-to-rush-your-pet-to-emergency",
    title: "When to Rush Your Pet to Emergency",
    excerpt: "Know the signs.",
    coverImage: IMG("critical-care.jpg"),
    category: "emergency",
    categoryLabel: "Emergency",
    categoryIcon: MdEmergency,
    author: A.joseph,
    publishedAt: "February 15, 2026",
    readTime: "5 min read",
    tags: ["emergency"],
    content: [
      "One of the hardest decisions a pet owner faces is knowing when a situation warrants an emergency clinic visit versus waiting for a morning appointment. The anxiety of not knowing — especially late at night — is real. This guide is designed to give you clear criteria so that when something happens, you can act quickly and confidently rather than spending precious minutes searching for answers online.",
      "Go immediately if your pet is struggling to breathe. Open-mouth breathing in a cat is always an emergency. A dog breathing with exaggerated effort, extended neck, blue or grey gums, or making a loud rasping sound needs oxygen and veterinary intervention within minutes. Respiratory distress can escalate to respiratory arrest extremely rapidly — do not wait to see if it improves.",
      "Bloat — or gastric dilatation-volvulus (GDV) — is a life-threatening emergency that primarily affects large, deep-chested breeds like German Shepherds, Boerboels, and Great Danes. Signs include a visibly distended, hard abdomen, unproductive retching (the dog tries to vomit but nothing comes up), restlessness, and rapid deterioration. Without surgery within hours, GDV is fatal. If you own a large-breed dog and see these signs, drive to us immediately.",
      "Seizures lasting more than five minutes, or multiple seizures within a 24-hour period, require emergency care. A single brief seizure (under two minutes) in a dog with a known epilepsy diagnosis can usually be monitored at home and reported to your vet the next day — but any seizure in a cat, any first-ever seizure in a dog, or any seizure accompanied by prolonged recovery, confusion, or another episode should be seen urgently.",
      "Trauma — being hit by a car, falling from a height, a dog bite wound — always warrants emergency evaluation even if your pet appears to be walking and acting normally. Internal bleeding, pneumothorax (collapsed lung), and spinal injury can all present with minimal external signs in the first hour. The adrenaline of trauma temporarily masks pain and shock; what looks manageable can deteriorate rapidly.",
      "Other situations requiring same-day or emergency care include: suspected ingestion of toxins (rat poison, human medications, xylitol-containing foods, certain plants), inability to urinate in a male cat (a blocked bladder is fatal within 24 to 48 hours), eye injuries or sudden changes in vision, snake or spider bites, severe vomiting or diarrhoea with blood, and collapse or extreme weakness. When in doubt, call us — we would far rather reassure you over the phone than have you arrive too late.",
      "Keep our emergency number saved in your phone before you need it. When transporting an injured pet, move them as little as possible, support the spine if you suspect a fall or trauma, use a blanket or box as a makeshift stretcher, and keep them warm and quiet. Do not muzzle a pet that is having difficulty breathing. Stay calm — animals pick up on human anxiety, and your composure genuinely helps.",
    ],
  },
  {
    slug: "how-often-should-you-groom-your-dog",
    title: "How Often Should You Groom Your Dog?",
    excerpt: "Depends on breed.",
    coverImage: IMG("pet-grooming.jpg"),
    category: "grooming",
    categoryLabel: "Grooming",
    categoryIcon: MdSpa,
    author: A.brian,
    publishedAt: "February 5, 2026",
    readTime: "6 min read",
    tags: ["grooming"],
    content: [
      "Ask ten dog owners how often they groom their dogs and you will get ten different answers — and most of them will be wrong, not through negligence, but simply because grooming needs vary so dramatically between breeds that advice meant for one dog can be completely inappropriate for another. The right grooming frequency is determined by coat type, lifestyle, skin health, and the dog's individual tolerance for the process.",
      "Short-coated breeds — Labrador Retrievers, Dachshunds, Boxers, and most terriers — are the low-maintenance end of the spectrum. A weekly brush with a rubber curry comb or bristle brush to remove dead hair and distribute skin oils, a bath every four to six weeks, and regular nail trims is usually sufficient. Despite their easy coats, these dogs still shed and still benefit from consistent grooming — both for cleanliness and for the health checks that come with it.",
      "Double-coated breeds — German Shepherds, Siberian Huskies, Chow Chows, and the popular Boerboel cross-breeds common in Nairobi — require more attention, particularly during shedding season. Weekly brushing with an undercoat rake or slicker brush prevents the dense undercoat from matting close to the skin, which can trap moisture and cause hot spots. During heavy shedding periods, daily brushing for a few weeks will dramatically reduce the amount of hair ending up on your furniture and floors.",
      "Long-coated and drop-coated breeds — Shih Tzus, Maltese, Lhasa Apsos, Afghan Hounds — need professional grooming every four to six weeks without exception. Their continuously growing hair mats rapidly, especially around the ears, armpits, groin, and behind the collar. Mats are not just untidy; severe matting pulls the skin, harbours moisture and bacteria, and can become so tight that they restrict movement or conceal wounds. If matting is already present, shaving down and starting fresh is kinder than attempting to brush through it.",
      "Poodles and Poodle crosses — Maltipoos, Goldendoodles, Cavapoos — are among the most common breeds we see in Nairobi and are frequently misunderstood by their owners. Their non-shedding coats do not mean low maintenance; the opposite is true. Their curly hair must be clipped every six to eight weeks and brushed at home at least three times per week to prevent the tight, skin-hugging mats that develop alarmingly fast, especially in dogs that swim or get wet regularly.",
      "Beyond brushing and bathing, a complete grooming routine includes nail trims every three to four weeks (overgrown nails alter gait and cause joint strain), ear cleaning every one to two weeks for floppy-eared breeds prone to moisture build-up and infection, and teeth brushing as often as daily. We also check anal glands during grooming sessions — impacted anal glands are uncomfortable and often go unnoticed by owners until they become infected.",
      "Our professional grooming sessions at the clinic are designed to be a positive, stress-free experience. For dogs with anxiety around grooming, we use slow introductions, positive reinforcement, and, where necessary, consultation with our vets about mild calming support before appointments. Regular grooming from puppyhood is the single best way to ensure your dog remains comfortable with the process throughout their life — and it gives us a monthly opportunity to catch early signs of skin conditions, lumps, ear infections, or dental disease that might otherwise go unnoticed.",
    ],
  },
  {
    slug: "dairy-cattle-health-tips-kiambu",
    title: "Dairy Health Tips",
    excerpt: "Better yields.",
    coverImage: IMG("house-farm-visits.jpg"),
    category: "livestock",
    categoryLabel: "Livestock",
    categoryIcon: FaSeedling,
    author: A.kevin,
    publishedAt: "January 25, 2026",
    readTime: "7 min read",
    tags: ["livestock"],
    content: [
      "Dairy farming in the Nairobi and Kiambu region is a cornerstone of both food security and household income for tens of thousands of smallholder farmers. The difference between a herd that achieves 20 litres per cow per day and one that struggles to reach 10 litres is rarely genetics alone — it almost always comes down to health management, nutrition, and the consistency of veterinary care.",
      "Mastitis remains the single most economically damaging disease in dairy herds across Kenya. It costs farmers not only in lost milk production and discarded milk during treatment, but in culling costs when chronic cases are not caught early enough to resolve. The California Mastitis Test (CMT) is a simple, inexpensive paddle test that every dairy farmer should learn to perform at home, every morning, before milking. Catching a subclinical case before it becomes clinical can save the quarter and the cow.",
      "Proper milking hygiene is the primary prevention strategy for mastitis. Teat dipping with an iodine-based pre-dip, waiting 30 seconds, wiping dry with a single-use paper towel, checking the fore-strip for clots or abnormal milk, and post-dip with a barrier teat dip after every milking is the gold standard. Ensure milking equipment is correctly calibrated — over-milking and poor vacuum levels are significant contributors to teat damage and infection.",
      "Foot rot and lameness are the second most common productivity killers. Cattle spend less time at the feeding trough and more time lying down when their feet hurt, directly impacting both dry matter intake and milk production. Routine foot bathing — walking cattle through a copper sulphate or formalin solution two to three times per week — dramatically reduces the bacterial load around the hooves. Any lame cow should be examined within 24 hours; delays allow mild foot rot to progress to more severe conditions requiring longer recovery.",
      "Reproductive efficiency drives profitability. A cow that takes 18 months to reconceive after calving is costing you a full lactation cycle. Target a calving interval of 12 to 13 months. This requires cows to be served or inseminated by 85 days post-calving, which in turn requires good body condition at calving (BCS 3 to 3.5), accurate heat detection, and prompt attention to reproductive conditions like retained placenta, metritis, and ovarian cysts. Our large animal team offers routine reproductive examinations and can advise on synchronisation protocols for herds with poor conception rates.",
      "Vaccination and deworming are non-negotiable for productive herds. In central Kenya, the core vaccination programme for dairy cattle includes lumpy skin disease, foot-and-mouth disease (where outbreaks are active), and blackleg. East Coast Fever (ECF) immunisation through the infection and treatment method is strongly recommended for calves in tick-infested areas — ECF remains one of the biggest calf mortality causes in the region. Deworming with strategic, targeted treatments based on faecal egg counts is more effective and helps prevent the anthelmintic resistance that comes from routine blanket dosing.",
      "Nutrition underpins all of the above. A cow producing 20 litres a day has enormous energy, protein, and mineral demands that Napier grass alone cannot meet. Work with your vet or an animal nutritionist to formulate a ration that incorporates quality dairy meal, mineral supplementation (particularly phosphorus, magnesium, and selenium, which are commonly deficient in central Kenya soils), and adequate clean water — at least 80 to 100 litres per cow per day for a high-producing animal. Invest in your nutrition programme and everything else in your herd management becomes easier.",
    ],
  },
  {
    slug: "new-ultrasound-machine-announcement",
    title: "New Ultrasound Upgrade",
    excerpt: "Better diagnostics.",
    coverImage: IMG("lab.jpg"),
    category: "clinic-news",
    categoryLabel: "Clinic News",
    categoryIcon: FaFlask,
    author: A.sarah,
    publishedAt: "January 10, 2026",
    readTime: "4 min read",
    tags: ["clinic"],
    content: [
      "We are thrilled to share some exciting news with our clients and the wider pet-owning community in Nairobi. As of January 2026, our clinic has upgraded to a state-of-the-art digital ultrasound system — a significant investment that meaningfully expands what we can see, diagnose, and treat for your animals right here at the clinic, without the need for referral to a specialist centre.",
      "Ultrasound has long been one of the most valuable diagnostic tools in veterinary medicine. Unlike X-rays, which are excellent for visualising bone and detecting masses, ultrasound allows us to look inside soft tissue organs in real time — watching the heart contract, assessing blood flow, measuring organ dimensions, identifying fluid, and guiding the placement of biopsy needles with precision. It is non-invasive, requires no anaesthesia in most cases, and produces results immediately.",
      "Our new machine features significantly higher image resolution than our previous unit, with improved depth penetration for larger patients and enhanced high-frequency probes for detailed examination of small animals and superficial structures. In practical terms, this means we can now detect smaller lesions, evaluate cardiac function with greater accuracy, perform more confident abdominal surveys, and visualise structures that were previously at the limits of our imaging capability.",
      "For our canine and feline patients, the most common applications include abdominal ultrasound for liver, spleen, kidneys, bladder, and intestinal assessments, echocardiography (heart ultrasound) for patients with murmurs or suspected cardiac disease, pregnancy confirmation and foetal viability checks, and ultrasound-guided fine needle aspirates — allowing us to sample suspicious masses or lymph nodes with minimal risk and no need for surgical exploration.",
      "We are also pleased to offer this service for our large animal clients. Reproductive ultrasound for cattle and horses has been available at our clinic for some years, but the improved image quality of our new system makes early pregnancy detection and ovarian assessments more accurate than ever. We will also be using it for thoracic evaluations in cattle suspected of respiratory disease, a diagnostic application that has grown significantly in our large animal practice.",
      "We understand that diagnostic costs are a real consideration for our clients. Our goal with this upgrade was not to introduce new costs but to deliver better answers faster — reducing the need for exploratory procedures, shortening the time to diagnosis, and ultimately giving your animals more targeted, more effective treatment. If you have any questions about whether ultrasound might be helpful for your pet's ongoing concern, please do not hesitate to ask at your next appointment or give us a call.",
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
    .filter(
      (p) =>
        p.slug !== currentSlug &&
        (p.category === current.category ||
          p.tags.some((t) => current.tags.includes(t)))
    )
    .slice(0, count);
}