"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaTooth,
  FaHeart,
  FaCut,
  FaFlask,
  FaTeeth,
  FaXRay,
  FaHandSparkles,
  FaGraduationCap,
  FaExclamationCircle,
  FaSmile,
} from "react-icons/fa";

export default function DentalPage() {
  return (
    <ServicePageLayout
      badge="Oral health"
      badgeIcon={FaTooth}
      title="Dental Care"
      tagline="Healthy mouth, healthier pet."
      heroImage="https://placedog.net/501"
      heroImageAlt="Veterinary dental procedure on a dog"
      intro={[
        "By the age of three, over 80% of dogs and 70% of cats have some form of dental disease — yet it remains one of the most overlooked areas in pet health. If your pet has bad breath, it's almost certainly not 'normal.' It's a sign of bacterial build-up, gum inflammation, or tooth decay that needs attention.",
        "Untreated dental disease causes chronic pain that animals are remarkably good at hiding. Pets rarely stop eating even with fractured teeth or severe gingivitis — they simply chew differently. Over time, bacteria from infected gums can enter the bloodstream and damage the heart, liver, and kidneys.",
        "Our dental services range from routine oral health assessments during wellness exams to full dental procedures under anaesthesia — ultrasonic scaling, polishing, dental X-rays to see what's happening below the gumline, and extractions when teeth are beyond saving.",
        "We'll also teach you practical at-home dental care techniques — toothbrushing (yes, really), dental chews, water additives, and diet choices — so you can maintain your pet's oral health between professional cleanings.",
      ]}
      highlights={[
        {
          icon: FaTeeth,
          title: "Ultrasonic scaling & polishing",
          description:
            "Hospital-grade ultrasonic scalers remove tartar above and below the gumline, followed by polishing to slow re-accumulation.",
        },
        {
          icon: FaXRay,
          title: "Dental X-rays",
          description:
            "Two-thirds of every tooth is hidden below the gum. X-rays reveal root abscesses, fractures, and bone loss invisible to the eye.",
        },
        {
          icon: FaCut,
          title: "Surgical extractions",
          description:
            "Severely diseased or fractured teeth are removed carefully under anaesthesia with proper pain management and wound closure.",
        },
        {
          icon: FaExclamationCircle,
          title: "Gum disease grading",
          description:
            "We grade periodontal disease on a 0–4 scale and explain exactly where your pet stands and what treatment is needed.",
        },
        {
          icon: FaHandSparkles,
          title: "Safe anaesthesia protocols",
          description:
            "Dental procedures require anaesthesia for safety and thoroughness. We follow the same rigorous monitoring as full surgery.",
        },
        {
          icon: FaGraduationCap,
          title: "At-home care coaching",
          description:
            "We show you how to brush your pet's teeth, recommend dental diets, and suggest chews that actually work.",
        },
      ]}
      includes={[
        "Oral health assessment",
        "General anaesthesia with full monitoring",
        "Ultrasonic scaling (supra & subgingival)",
        "Tooth polishing",
        "Full-mouth dental X-rays",
        "Periodontal disease grading",
        "Tooth extractions (if necessary)",
        "Post-procedure pain management",
        "Dental care home kit & instructions",
        "Follow-up check included",
      ]}
      process={[
        {
          step: 1,
          title: "Oral assessment",
          description:
            "We examine your pet's mouth during a wellness visit and recommend a dental procedure if disease is present.",
        },
        {
          step: 2,
          title: "Pre-dental blood work",
          description:
            "On the day of the procedure, we run blood work to confirm your pet is safe for anaesthesia.",
        },
        {
          step: 3,
          title: "Dental procedure",
          description:
            "Under anaesthesia: X-rays, scaling, polishing, and extractions if needed. Full monitoring throughout.",
        },
        {
          step: 4,
          title: "Recovery & home care plan",
          description:
            "Your pet goes home the same day with pain meds, soft food instructions, and an at-home dental care plan.",
        },
      ]}
      pricingNote="Dental cleanings from KSh 6,000 (cats) / KSh 8,000 (dogs). Includes anaesthesia, scaling, polishing, and X-rays. Extractions are priced per tooth and discussed before proceeding."
      gallery={[
        { src: "https://placedog.net/346", alt: "Dental scaling in progress" },
        {
          src: "https://placedog.net/58",
          alt: "Dental X-ray showing root abscess",
        },
        {
          src: "https://placedog.net/5",
          alt: "Clean teeth after dental procedure",
        },
        {
          src: "https://placedog.net/507",
          alt: "At-home brushing demonstration",
        },
      ]}
      faqs={[
        {
          q: "Why does my pet need anaesthesia for a dental cleaning?",
          a: "Thorough cleaning requires scaling below the gumline, which is painful and impossible to do safely on an awake animal. Anaesthesia also allows us to take X-rays and examine every tooth properly. 'Anaesthesia-free dentals' are cosmetic only and miss the disease that matters.",
        },
        {
          q: "My dog's breath smells bad — is that normal?",
          a: "No. Persistent bad breath is almost always a sign of dental disease — bacterial build-up, gum infection, or decaying teeth. It's worth getting checked.",
        },
        {
          q: "How often does my pet need a dental cleaning?",
          a: "Most pets benefit from a professional cleaning every 1–2 years, depending on breed, diet, and home care. Small breeds and brachycephalic (flat-faced) breeds often need more frequent attention.",
        },
        {
          q: "Can I really brush my cat's teeth?",
          a: "Yes — with patience and the right approach. We'll show you how to introduce a finger brush gradually. Even 3 times a week makes a big difference in slowing tartar build-up.",
        },
        {
          q: "Will my pet be in pain after extractions?",
          a: "We use multi-modal pain management — nerve blocks during the procedure and take-home pain medication for 3–5 days. Most pets eat soft food comfortably within 24 hours and feel much better once the diseased tooth is gone.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Includes oral health assessment",
          icon: FaHeart,
        },
        {
          name: "Spay, Neuter & Surgery",
          href: "/our-services/surgery-service",
          description: "Surgical expertise & anaesthesia",
          icon: FaCut,
        },
        {
          name: "Lab & Diagnostics",
          href: "/our-services/diagnostics-service",
          description: "Pre-dental blood screening",
          icon: FaFlask,
        },
      ]}
    />
  );
}
