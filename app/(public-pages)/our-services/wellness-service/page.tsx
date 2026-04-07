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
      tagline="Prevention keeps pets healthy and happy"
      heroImage="/gallery/wellness-exams.jpg"
      heroImageAlt="Veterinarian performing a wellness exam on a dog"
      intro={[
        "A comprehensive wellness exam is the most important step in maintaining your pet's health. Think of it as a complete checkup from nose to tail that identifies problems before they become serious or costly.",
        "During each visit, our veterinarians examine eyes, ears, teeth, skin, coat, heart, lungs, abdomen, joints, lymph nodes, and overall body condition. Early detection of issues such as heart murmurs, dental disease, skin growths, joint stiffness, or weight changes allows prompt intervention.",
        "We also review your pet's diet, exercise, behaviour, litter box or toilet habits, and home environment. Conditions like kidney disease, diabetes, thyroid disorders, or arthritis are easier to manage when identified early. A thirty-minute exam today can prevent months of discomfort and reduce emergency expenses.",
        "Wellness exams are essential for puppies and kittens in their first year of rapid growth and vaccinations. Senior pets benefit from twice-yearly visits to monitor age-related changes and maintain quality of life.",
      ]}
      highlights={[
        {
          icon: FaClipboardCheck,
          title: "Complete head-to-tail assessment",
          description:
            "Every organ and system is evaluated including eyes, ears, teeth, heart, lungs, skin, joints, abdomen, and lymph nodes to identify early problems.",
        },
        {
          icon: FaWeight,
          title: "Body condition and nutrition evaluation",
          description:
            "We assess weight, muscle mass, and diet to provide a tailored nutrition plan for your pet's age and lifestyle.",
        },
        {
          icon: FaCalendarCheck,
          title: "Personalised wellness plan",
          description:
            "Customised schedule for vaccinations, deworming, dental care, and age-appropriate screenings with SMS reminders to keep you on track.",
        },
        {
          icon: FaUserMd,
          title: "Unhurried consultations",
          description:
            "Each visit is thirty minutes to ensure time for discussion, questions, and addressing any concerns about your pet's health.",
        },
        {
          icon: FaBone,
          title: "Early disease detection",
          description:
            "Identifying conditions such as kidney disease, diabetes, or heart problems early can significantly extend your pet's life.",
        },
        {
          icon: FaFlask,
          title: "Optional same-day blood tests",
          description:
            "Wellness blood panels can be completed in thirty minutes, ideal for senior pets or pre-surgical evaluations.",
        },
      ]}
      includes={[
        "Full physical examination",
        "Weight and body condition scoring",
        "Heart and lung assessment",
        "Eye, ear, and dental inspection",
        "Skin and coat evaluation",
        "Joint and mobility check",
        "Parasite screening for fleas, ticks, and worms",
        "Nutrition and diet guidance",
        "Age-specific screening recommendations",
        "Personalised wellness plan with reminders",
      ]}
      process={[
        {
          step: 1,
          title: "Schedule your visit",
          description:
            "Book online or walk in. Appointments are recommended for a smoother experience.",
        },
        {
          step: 2,
          title: "Medical history and weigh-in",
          description:
            "Our nurse records weight, temperature, and discusses any observations or concerns you have noticed at home.",
        },
        {
          step: 3,
          title: "Detailed examination",
          description:
            "The veterinarian conducts a thorough nose-to-tail evaluation, explaining findings and recommendations along the way.",
        },
        {
          step: 4,
          title: "Wellness plan and next steps",
          description:
            "You leave with a clear plan including preventive care, any medications, and the next appointment scheduled.",
        },
      ]}
      pricingNote="Wellness exams start from KSh 1,500. Optional blood panels from KSh 3,000. Costs are discussed upfront and tailored to your pet's needs."
      gallery={[
        {
          src: "/gallery/wellness-exams-1.jpg",
          alt: "Vet checking a cat's heartbeat",
        },
        {
          src: "/gallery/wellness-exams.jpg",
          alt: "Puppy weigh-in at reception",
        },
        {
          src: "/gallery/wellness-exams-2.jpg",
          alt: "Dog having eyes examined",
        },
        {
          src: "/gallery/wellness-exams-3.jpg",
          alt: "Vet discussing results with pet owner",
        },
      ]}
      faqs={[
        {
          q: "How often should my pet have a wellness exam?",
          a: "Adult pets benefit from annual exams. Puppies, kittens, and senior pets should have visits twice a year. High-risk breeds may require more frequent checks.",
        },
        {
          q: "My pet appears healthy. Is an exam still necessary?",
          a: "Yes. Pets often hide discomfort. Early conditions such as dental disease, kidney problems, or cancer may show no visible signs. Wellness exams catch issues before they progress.",
        },
        {
          q: "What should I bring to the appointment?",
          a: "Bring any vaccination records, medications, supplements, and if possible, a fresh stool sample. Include details about your pet's diet and routine.",
        },
        {
          q: "Can wellness exams be combined with vaccinations?",
          a: "Yes. We can administer vaccines, deworm, and perform blood work during the same visit to save time and ensure comprehensive care.",
        },
        {
          q: "How long does a wellness exam take?",
          a: "Standard wellness visits are thirty minutes. If additional tests or blood work are required, plan for forty-five to sixty minutes.",
        },
      ]}
      related={[
        {
          name: "Vaccinations and Deworming",
          href: "/our-services/vaccinations-service",
          description: "Keep vaccinations and protection up to date",
          icon: FaShieldAlt,
        },
        {
          name: "Lab and Diagnostics",
          href: "/our-services/diagnostics-service",
          description: "In-house blood tests and imaging",
          icon: FaFlask,
        },
        {
          name: "Dental Care",
          href: "/our-services/dental-service",
          description: "Routine oral health assessments",
          icon: FaTooth,
        },
      ]}
    />
  );
}
