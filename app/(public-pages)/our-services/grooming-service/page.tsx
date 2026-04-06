"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaHeart,
  FaShieldAlt,
  FaTooth,
  FaShower,
  FaCut,
  FaSearch,
  FaDog,
  FaCat,
  FaAllergies,
  FaSmile,
} from "react-icons/fa";
import { MdSpa, MdPets } from "react-icons/md";

export default function GroomingPage() {
  return (
    <ServicePageLayout
      badge="Grooming"
      badgeIcon={MdSpa}
      title="Pet Grooming"
      tagline="Clean coat, happy pet, happier home."
      heroImage="https://placedog.net/300"
      heroImageAlt="Dog being groomed at The Animal Doctor"
      intro={[
        "Professional grooming isn't just about making your pet look good — though they will. It's a critical part of skin health, parasite prevention, and early disease detection. Matted coats can hide skin infections. Overgrown nails can affect posture and joint health. Dirty ears breed bacteria and yeast infections.",
        "Our grooming team handles dogs and cats of all breeds and temperaments — from a fidgety Chihuahua to a 50 kg Boerboel who's never had a bath. We work patiently and gently, using low-stress handling techniques that keep your pet calm throughout the session.",
        "Every grooming visit includes a quick health check by our groomer, who is trained to spot skin irritations, ear infections, dental problems, lumps, ticks, and suspicious lesions. Anything unusual is flagged directly to our veterinary team — giving you an extra layer of preventive care built into a service your pet already needs.",
        "We stock veterinary-grade shampoos for sensitive skin, medicated washes for fungal and bacterial conditions, and hypoallergenic products for pets with known allergies. No harsh chemicals, no perfumes that irritate.",
      ]}
      highlights={[
        {
          icon: FaShower,
          title: "Full bath & blow-dry",
          description:
            "Warm water, vet-grade shampoos, thorough rinsing, and professional drying — coat-type appropriate.",
        },
        {
          icon: FaCut,
          title: "Breed-specific styling",
          description:
            "From Poodle clips to Shih Tzu teddy bears to Cocker Spaniel trims — we know the breed standards and pet-friendly styles.",
        },
        {
          icon: FaSearch,
          title: "Health check during grooming",
          description:
            "Our groomers check for lumps, parasites, skin infections, ear issues, and dental problems — flagging anything to the vet team.",
        },
        {
          icon: FaAllergies,
          title: "Sensitive & medicated washes",
          description:
            "Hypoallergenic, anti-fungal, and anti-bacterial shampoo options for pets with skin conditions.",
        },
        {
          icon: MdPets,
          title: "Low-stress handling",
          description:
            "Gentle techniques, calm environment, and patience — especially for anxious or first-time grooming pets.",
        },
        {
          icon: FaSmile,
          title: "Nail, ear & gland care",
          description:
            "Nail clipping and filing, ear cleaning and inspection, and anal gland expression included in full groom packages.",
        },
      ]}
      includes={[
        "Warm bath with appropriate shampoo",
        "Professional blow-dry & brushing",
        "Breed-specific coat trimming / styling",
        "Nail clipping & filing",
        "Ear cleaning & inspection",
        "Anal gland expression",
        "Teeth check & breath freshener",
        "Skin & coat health assessment",
        "Parasite check (fleas, ticks)",
        "Bandana or bow tie finish",
      ]}
      process={[
        {
          step: 1,
          title: "Drop off & consultation",
          description:
            "Bring your pet in the morning. We discuss coat condition, style preferences, and any skin concerns.",
        },
        {
          step: 2,
          title: "Bath & treatment",
          description:
            "Warm bath, shampoo suited to your pet's coat and skin type, thorough rinse, and conditioning if needed.",
        },
        {
          step: 3,
          title: "Trim, clip & finish",
          description:
            "Coat trim or breed styling, nail clip, ear clean, gland expression, and a final brush-out.",
        },
        {
          step: 4,
          title: "Health report & pick-up",
          description:
            "We call you when your pet is ready. Any health concerns spotted by the groomer are reported to you on pick-up.",
        },
      ]}
      pricingNote="Bath & brush from KSh 1,500 (small dogs/cats). Full groom from KSh 2,500. Large breeds from KSh 4,000. Medicated baths quoted separately based on product used."
      gallery={[
        { src: "https://placedog.net/301", alt: "Dog getting a bath" },
        { src: "https://placedog.net/302", alt: "Cat being gently blow-dried" },
        {
          src: "https://placedog.net/304",
          alt: "Nail clipping on a calm poodle",
        },
        {
          src: "https://placedog.net/306",
          alt: "Freshly groomed Shih Tzu with bow",
        },
      ]}
      faqs={[
        {
          q: "How often should I have my pet groomed?",
          a: "Most dogs benefit from professional grooming every 4–8 weeks depending on breed and coat type. Short-coated breeds can go longer; long-coated breeds like Shih Tzus and Poodles need more frequent sessions. Cats typically need grooming every 8–12 weeks.",
        },
        {
          q: "My dog hates baths — can you still groom them?",
          a: "Absolutely. Our team specialises in low-stress handling. We go at your pet's pace, use calming techniques, and take breaks when needed. Most nervous pets settle down significantly after the first visit.",
        },
        {
          q: "Can you groom cats?",
          a: "Yes. We groom cats of all breeds — from Persian lion cuts to basic bath-and-brush sessions. Cat grooming requires specific handling skills that our team is trained in.",
        },
        {
          q: "Do you use flea/tick shampoo during grooming?",
          a: "We can, but we generally recommend topical or oral preventatives for longer-lasting protection. If your pet has an active infestation, we'll use a medicated wash and coordinate with the vet for a proper treatment plan.",
        },
        {
          q: "How long does a full groom take?",
          a: "Allow 2–3 hours for a full groom (bath, dry, trim, nails, ears, glands). Simple bath-and-brush sessions take about 1–1.5 hours. Large or matted coats may take longer.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Pair grooming with a health check",
          icon: FaHeart,
        },
        {
          name: "Vaccinations & Deworming",
          href: "/our-services/vaccinations-service",
          description: "Tick & flea prevention",
          icon: FaShieldAlt,
        },
        {
          name: "Dental Care",
          href: "/our-services/dental-service",
          description: "Complete oral health",
          icon: FaTooth,
        },
      ]}
    />
  );
}
