"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaShieldAlt,
  FaHeart,
  FaCut,
  FaTruck,
  FaSyringe,
  FaBell,
  FaBug,
  FaPaw,
  FaChild,
  FaCalendarAlt,
} from "react-icons/fa";

export default function VaccinationsPage() {
  return (
    <ServicePageLayout
      badge="Protection"
      badgeIcon={FaShieldAlt}
      title="Vaccinations & Deworming"
      tagline="Keep the diseases away, not the adventures."
      heroImage="https://placedog.net/100"
      heroImageAlt="Puppy receiving a vaccination at the clinic"
      intro={[
        "Vaccinations are one of the most effective and affordable ways to protect your pet against serious, often fatal diseases. A single vaccine can prevent conditions that cost tens of thousands of shillings to treat — if they're treatable at all.",
        "We administer core vaccines for dogs — distemper, parvovirus, canine hepatitis, and rabies — and for cats — feline panleukopenia, calicivirus, herpesvirus, and rabies. Beyond the core set, we assess your pet's lifestyle, environment, and travel habits to recommend additional lifestyle vaccines like kennel cough (Bordetella), leptospirosis, and feline leukaemia (FeLV).",
        "Deworming is equally critical. Intestinal parasites — roundworms, hookworms, tapeworms, and whipworms — are common in Kenya's warm climate and can cause weight loss, anaemia, diarrhoea, and in severe cases, life-threatening bowel obstruction. Some parasites are also zoonotic, meaning they can spread to humans, especially children.",
        "We build a personalised vaccination and parasite-prevention calendar for every patient — from first puppy or kitten shots through to annual adult boosters — and send you SMS reminders so nothing falls through the cracks.",
      ]}
      highlights={[
        {
          icon: FaSyringe,
          title: "Full vaccine protocols",
          description:
            "Core and lifestyle vaccines for dogs and cats, following international WSAVA guidelines adapted for Kenya.",
        },
        {
          icon: FaChild,
          title: "Puppy & kitten starter series",
          description:
            "A structured 3–4 dose primary course starting at 6–8 weeks, with clear milestones for each visit.",
        },
        {
          icon: FaBug,
          title: "Comprehensive parasite control",
          description:
            "Deworming plus tick, flea, and mite prevention — tailored to your pet's environment and risk level.",
        },
        {
          icon: FaBell,
          title: "SMS & WhatsApp reminders",
          description:
            "Never miss a booster. Automated reminders land on your phone before every due date.",
        },
        {
          icon: FaCalendarAlt,
          title: "Convenient scheduling",
          description:
            "Vaccine visits are quick — typically 15–20 minutes — and can be combined with wellness exams.",
        },
        {
          icon: FaPaw,
          title: "Rabies certification",
          description:
            "Official rabies vaccination certificates for county licensing, travel, and boarding requirements.",
        },
      ]}
      includes={[
        "Core vaccinations (DHPP / FVRCP)",
        "Rabies vaccination & certification",
        "Lifestyle vaccines (Bordetella, Lepto, FeLV)",
        "Puppy / kitten primary course (3–4 doses)",
        "Annual adult booster shots",
        "Broad-spectrum deworming",
        "Tick & flea prevention plan",
        "Vaccination record card",
        "SMS booster reminders",
        "Travel health certificates",
      ]}
      process={[
        {
          step: 1,
          title: "Initial assessment",
          description:
            "We review your pet's age, history, lifestyle, and any previous vaccinations.",
        },
        {
          step: 2,
          title: "Custom schedule",
          description:
            "A personalised vaccination calendar is created covering the full first year and beyond.",
        },
        {
          step: 3,
          title: "Administer & record",
          description:
            "Vaccines are given, deworming administered, and everything is logged in your pet's file.",
        },
        {
          step: 4,
          title: "Reminders & follow-up",
          description:
            "Automated reminders notify you before each booster is due. No more missed dates.",
        },
      ]}
      pricingNote="Individual vaccines from KSh 800. Puppy/kitten starter packages from KSh 3,500 (includes first 3 visits). Deworming from KSh 500."
      gallery={[
        {
          src: "https://placedog.net/101",
          alt: "Kitten receiving first vaccine",
        },
        { src: "https://placedog.net/102", alt: "Dog vaccination card" },
        { src: "https://placedog.net/103", alt: "Puppy starter package visit" },
        {
          src: "https://placedog.net/104",
          alt: "Flea and tick prevention products",
        },
      ]}
      faqs={[
        {
          q: "When should my puppy or kitten start vaccinations?",
          a: "The primary vaccination course typically starts at 6–8 weeks of age, with boosters at 3–4 week intervals until 16 weeks. Rabies is given at 12 weeks or older.",
        },
        {
          q: "Are there any side effects?",
          a: "Mild lethargy or slight swelling at the injection site for 24–48 hours is normal. Serious reactions are very rare. We monitor your pet for 15 minutes after every injection.",
        },
        {
          q: "My adult dog has never been vaccinated — is it too late?",
          a: "Not at all. Adult dogs can start a primary vaccination course at any age. We'll design a catch-up schedule that gets them fully protected as quickly as safely possible.",
        },
        {
          q: "How often does my pet need boosters?",
          a: "Core vaccines are typically boosted annually or every three years depending on the product. We follow the latest WSAVA guidelines for Kenya. Deworming is recommended every 3 months for most pets.",
        },
        {
          q: "Do you provide vaccination certificates for travel?",
          a: "Yes. We issue official rabies certificates and can prepare the health documentation needed for domestic or international pet travel.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Combine vaccines with a full check-up",
          icon: FaHeart,
        },
        {
          name: "Spay, Neuter & Surgery",
          href: "/our-services/surgery-service",
          description: "Pre-surgical health screening",
          icon: FaCut,
        },
        {
          name: "House & Farm Visits",
          href: "/our-services/housecalls-service",
          description: "Vaccines delivered to your door",
          icon: FaTruck,
        },
      ]}
    />
  );
}
