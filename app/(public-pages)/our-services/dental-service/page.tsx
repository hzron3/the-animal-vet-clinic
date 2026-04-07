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
      tagline="Healthy mouth, happier pet."
      heroImage="/gallery/dental-care-1.jpg"
      heroImageAlt="Veterinary dental procedure on a dog"
      intro={[
        "Dental disease affects most pets by the age of three, yet it is often overlooked. Bad breath, red gums, or difficulty chewing are warning signs that require attention.",
        "Untreated dental issues cause pain, affect eating, and can impact the heart, liver, and kidneys over time. Pets rarely show obvious discomfort, so regular checks are essential.",
        "Our services include oral exams during wellness visits, full dental procedures under anaesthesia, ultrasonic scaling and polishing, dental X-rays, and extractions when necessary.",
        "We also guide pet owners on at-home care — brushing, dental diets, chews, and water additives — to maintain oral health between professional cleanings.",
      ]}
      highlights={[
        {
          icon: FaTeeth,
          title: "Ultrasonic scaling & polishing",
          description:
            "Removes tartar and plaque above and below the gumline, followed by polishing to slow re-accumulation.",
        },
        {
          icon: FaXRay,
          title: "Dental X-rays",
          description:
            "Reveal hidden issues such as root infections, fractures, or bone loss that cannot be seen visually.",
        },
        {
          icon: FaCut,
          title: "Surgical extractions",
          description:
            "Careful removal of diseased or fractured teeth under anaesthesia with full pain management.",
        },
        {
          icon: FaExclamationCircle,
          title: "Gum disease grading",
          description:
            "We assess periodontal health and explain what treatment or follow-up is needed for each pet.",
        },
        {
          icon: FaHandSparkles,
          title: "Safe anaesthesia protocols",
          description:
            "We monitor your pet closely during dental procedures to ensure safety and comfort, just like during surgery.",
        },
        {
          icon: FaGraduationCap,
          title: "At-home care coaching",
          description:
            "Learn brushing techniques, diet recommendations, and dental chews to maintain oral health between visits.",
        },
      ]}
      includes={[
        "Oral health assessment",
        "Full anaesthesia with monitoring",
        "Ultrasonic scaling (supra & subgingival)",
        "Tooth polishing",
        "Full-mouth dental X-rays",
        "Periodontal disease grading",
        "Tooth extractions if needed",
        "Post-procedure pain management",
        "Dental care home kit & instructions",
        "Follow-up check included",
      ]}
      process={[
        {
          step: 1,
          title: "Oral assessment",
          description:
            "We check your pet’s mouth during a wellness visit and determine if a dental procedure is required.",
        },
        {
          step: 2,
          title: "Pre-dental blood work",
          description:
            "We perform blood tests to confirm your pet is fit for anaesthesia on the procedure day.",
        },
        {
          step: 3,
          title: "Dental procedure",
          description:
            "Under anaesthesia, we perform X-rays, scaling, polishing, and extractions if necessary, with full monitoring.",
        },
        {
          step: 4,
          title: "Recovery & home care plan",
          description:
            "Your pet goes home the same day with pain meds, dietary instructions, and a tailored home dental care plan.",
        },
      ]}
      pricingNote="Dental cleanings from KSh 6,000 (cats) / KSh 8,000 (dogs), including anaesthesia, scaling, polishing, and X-rays. Extractions are priced per tooth and discussed beforehand."
      gallery={[
        {
          src: "/gallery/dental-care-1.jpg",
          alt: "Dental scaling in progress",
        },
        {
          src: "/gallery/dental-care-2.jpg",
          alt: "Dental X-ray showing root abscess",
        },
        {
          src: "/gallery/dental-care-3.jpg",
          alt: "Clean teeth after dental procedure",
        },
        {
          src: "/gallery/dental-care-4.jpg",
          alt: "At-home brushing demonstration",
        },
      ]}
      faqs={[
        {
          q: "Why is anaesthesia needed for dental cleaning?",
          a: "Anaesthesia allows thorough cleaning below the gumline, safe X-rays, and proper treatment of hidden dental disease. Awake cleaning misses these issues.",
        },
        {
          q: "Is bad breath normal in pets?",
          a: "No — persistent bad breath usually indicates dental disease, bacterial build-up, or decaying teeth and should be checked by a vet.",
        },
        {
          q: "How often should my pet get a dental cleaning?",
          a: "Most pets benefit from a professional cleaning every 1–2 years. Small breeds and flat-faced breeds may need it more frequently.",
        },
        {
          q: "Can I brush my cat’s teeth?",
          a: "Yes — with patience and the right approach. Even brushing 2–3 times per week slows tartar build-up. We guide you on proper technique.",
        },
        {
          q: "Will my pet feel pain after extractions?",
          a: "We provide multi-modal pain relief during and after the procedure. Most pets eat soft food comfortably within 24 hours and feel much better once diseased teeth are removed.",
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
