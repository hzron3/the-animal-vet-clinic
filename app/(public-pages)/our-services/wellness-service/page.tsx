"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaHeart,
  FaShieldAlt,
  FaFlask,
  FaTooth,
  FaClipboardCheck,
  FaWeight,
  FaBone,
  FaUserMd,
  FaCalendarCheck,
} from "react-icons/fa";
import { MdSpa } from "react-icons/md";

export default function WellnessPage() {
  return (
    <ServicePageLayout
      badge="Preventive care"
      badgeIcon={FaHeart}
      title="Wellness Exams"
      tagline="Prevention is always better than cure."
      heroImage="https://placedog.net/50"
      heroImageAlt="Veterinarian performing a wellness exam on a dog"
      intro={[
        "A comprehensive wellness exam is the single most important thing you can do for your pet's health. Think of it as a full MOT — a nose-to-tail physical assessment that catches problems before they become painful, expensive, or life-threatening.",
        "During every wellness visit, our veterinarians check your pet's eyes, ears, teeth, skin, coat, heart, lungs, abdomen, joints, lymph nodes, and body condition. We're looking for early signs of disease — things like heart murmurs, dental infections, skin tumours, joint stiffness, or weight changes that you might not notice at home.",
        "We also take time to discuss your pet's diet, exercise habits, behaviour changes, litter-box or toilet habits, and home environment. Many conditions — kidney disease, diabetes, thyroid disorders, arthritis — are far more treatable when caught early. A 30-minute wellness exam today can save your pet months of discomfort and save you thousands in emergency bills.",
        "For puppies and kittens, wellness exams are especially important during the first year when growth is rapid and vaccination schedules are critical. For senior pets (7+ years), we recommend twice-yearly exams to stay ahead of age-related changes.",
      ]}
      highlights={[
        {
          icon: FaClipboardCheck,
          title: "Thorough head-to-tail assessment",
          description:
            "Every organ system is examined — eyes, ears, teeth, heart, lungs, skin, joints, abdomen, and lymph nodes.",
        },
        {
          icon: FaWeight,
          title: "Body condition & nutrition scoring",
          description:
            "We assess your pet's weight, muscle mass, and diet to create a tailored nutrition plan for their life stage.",
        },
        {
          icon: FaCalendarCheck,
          title: "Personalised wellness calendar",
          description:
            "A custom schedule for vaccinations, deworming, dental checks, and age-specific screenings — with SMS reminders.",
        },
        {
          icon: FaUserMd,
          title: "Unhurried consultations",
          description:
            "We allocate 30 minutes per wellness visit so there's always time for your questions and concerns.",
        },
        {
          icon: FaBone,
          title: "Early disease detection",
          description:
            "Catching kidney disease, diabetes, or heart conditions early can extend your pet's life by years.",
        },
        {
          icon: FaFlask,
          title: "Optional same-day blood work",
          description:
            "Add a wellness blood panel and get results in 30 minutes — ideal for senior pets or pre-anaesthetic screening.",
        },
      ]}
      includes={[
        "Complete physical examination",
        "Weight & body condition scoring",
        "Heart & lung auscultation",
        "Eye, ear & dental inspection",
        "Skin & coat assessment",
        "Joint & mobility evaluation",
        "Parasite check (fleas, ticks, worms)",
        "Nutrition & diet counselling",
        "Age-appropriate screening advice",
        "Personalised wellness plan & reminders",
      ]}
      process={[
        {
          step: 1,
          title: "Book online or walk in",
          description:
            "Schedule at a time that suits you. Walk-ins welcome but appointments get priority.",
        },
        {
          step: 2,
          title: "History & weigh-in",
          description:
            "Our nurse records your pet's weight, temperature, and any concerns you've noticed at home.",
        },
        {
          step: 3,
          title: "Full examination",
          description:
            "The vet performs a thorough nose-to-tail exam, explaining findings as they go.",
        },
        {
          step: 4,
          title: "Plan & next steps",
          description:
            "You leave with a clear wellness plan, any prescriptions, and your next appointment booked.",
        },
      ]}
      pricingNote="Wellness exams start from KSh 1,500. Blood work add-ons from KSh 3,000. We'll always discuss costs before proceeding."
      gallery={[
        {
          src: "https://placedog.net/51",
          alt: "Vet checking a cat's heartbeat",
        },
        { src: "https://placedog.net/52", alt: "Puppy weigh-in at reception" },
        { src: "https://placedog.net/53", alt: "Dog having eyes examined" },
        {
          src: "https://placedog.net/54",
          alt: "Vet discussing results with pet owner",
        },
      ]}
      faqs={[
        {
          q: "How often should my pet have a wellness exam?",
          a: "We recommend annual exams for adult pets and twice-yearly visits for puppies, kittens, and senior pets (7+ years). High-risk breeds may benefit from more frequent checks.",
        },
        {
          q: "My pet seems perfectly healthy — is a wellness exam still necessary?",
          a: "Absolutely. Animals are experts at hiding discomfort. Many conditions — kidney disease, dental infections, early-stage cancers — show no visible symptoms until they're advanced. A wellness exam catches these early.",
        },
        {
          q: "What should I bring to the appointment?",
          a: "Bring any previous vaccination records, a list of current medications or supplements, and a fresh stool sample if possible. If your pet is on a special diet, note the brand and amount.",
        },
        {
          q: "Can I combine a wellness exam with vaccinations?",
          a: "Yes — and we encourage it. We can administer due vaccines, perform deworming, and run blood work all in the same visit to save you an extra trip.",
        },
        {
          q: "How long does a wellness exam take?",
          a: "We allocate 30 minutes for a standard wellness visit. If blood work or additional diagnostics are needed, allow about 45–60 minutes.",
        },
      ]}
      related={[
        {
          name: "Vaccinations & Deworming",
          href: "/our-services/vaccinations-service",
          description: "Keep protection up to date",
          icon: FaShieldAlt,
        },
        {
          name: "Lab & Diagnostics",
          href: "/our-services/diagnostics-service",
          description: "In-house blood work & imaging",
          icon: FaFlask,
        },
        {
          name: "Dental Care",
          href: "/our-services/dental-service",
          description: "Oral health assessments",
          icon: FaTooth,
        },
      ]}
    />
  );
}
