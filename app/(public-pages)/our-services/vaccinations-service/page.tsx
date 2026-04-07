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
      title="Vaccinations and Deworming"
      tagline="Protect your pet and keep adventures safe"
      heroImage="/gallery/vaccinations-deworming.avif"
      heroImageAlt="Puppy receiving a vaccination at the clinic"
      intro={[
        "Vaccinations are one of the most effective ways to safeguard your pet against serious, sometimes fatal diseases. A timely vaccine can prevent illnesses that would be difficult or costly to treat.",
        "For dogs we provide protection against distemper, parvovirus, hepatitis, and rabies. For cats we cover panleukopenia, calicivirus, herpesvirus, and rabies. We also assess your pet's lifestyle and exposure risks to recommend additional vaccines such as kennel cough, leptospirosis, and feline leukemia.",
        "Deworming is equally important. Intestinal parasites such as roundworms, hookworms, tapeworms, and whipworms are common in Kenya and can cause weight loss, anemia, diarrhea, and in severe cases, intestinal blockages. Some parasites can infect humans, making deworming crucial for the whole household.",
        "We create a personalized vaccination and parasite prevention plan for every pet, from the first puppy or kitten series to adult boosters, and provide reminders via SMS to ensure every dose is delivered on time.",
      ]}
      highlights={[
        {
          icon: FaSyringe,
          title: "Complete vaccine protocols",
          description:
            "Core and lifestyle vaccines for dogs and cats, following international veterinary guidelines adapted for local conditions.",
        },
        {
          icon: FaChild,
          title: "Puppy and kitten starter series",
          description:
            "A structured 3 to 4 dose series starting at six to eight weeks, with clear milestones for each visit.",
        },
        {
          icon: FaBug,
          title: "Full parasite prevention",
          description:
            "Deworming and protection against ticks, fleas, and mites, tailored to your pet's environment and lifestyle.",
        },
        {
          icon: FaBell,
          title: "Automated reminders",
          description:
            "Never miss a booster with SMS and WhatsApp notifications sent before each scheduled vaccination.",
        },
        {
          icon: FaCalendarAlt,
          title: "Quick and convenient appointments",
          description:
            "Vaccinations take fifteen to twenty minutes and can be combined with a wellness exam for efficiency.",
        },
        {
          icon: FaPaw,
          title: "Official rabies certificates",
          description:
            "Certificates issued for licensing, travel, boarding, and legal compliance, giving you peace of mind.",
        },
      ]}
      includes={[
        "Core vaccines for dogs and cats",
        "Rabies vaccination and official certificate",
        "Lifestyle vaccines such as Bordetella, Leptospirosis, and FeLV",
        "Primary puppy and kitten vaccination series",
        "Annual booster shots for adults",
        "Comprehensive deworming",
        "Tick and flea prevention plan",
        "Vaccination record card",
        "SMS booster reminders",
        "Travel health documentation",
      ]}
      process={[
        {
          step: 1,
          title: "Initial assessment",
          description:
            "We review your pet's age, history, previous vaccinations, and risk factors to determine the best protection plan.",
        },
        {
          step: 2,
          title: "Custom vaccination schedule",
          description:
            "A personalized calendar is created for the full primary course and annual boosters, ensuring timely protection.",
        },
        {
          step: 3,
          title: "Administration and recording",
          description:
            "Vaccines and deworming are administered, recorded, and the pet's vaccination card updated.",
        },
        {
          step: 4,
          title: "Reminders and follow-up",
          description:
            "Automated SMS notifications keep you informed before each booster, making it simple to stay on schedule.",
        },
      ]}
      pricingNote="Individual vaccines from KSh 800. Puppy and kitten starter packages from KSh 3,500 including the first three visits. Deworming from KSh 500."
      gallery={[
        {
          src: "/gallery/vaccinations-deworming-1.jpg",
          alt: "Kitten receiving first vaccine",
        },
        {
          src: "/gallery/vaccinations-deworming-2.jpg",
          alt: "Dog vaccination card",
        },
        {
          src: "/gallery/vaccinations-deworming-3.jpg",
          alt: "Puppy starter package visit",
        },
        {
          src: "/gallery/vaccinations-deworming-4.jpg",
          alt: "Flea and tick prevention products",
        },
      ]}
      faqs={[
        {
          q: "When should my puppy or kitten start vaccinations?",
          a: "The primary course begins at six to eight weeks, with follow-up doses every three to four weeks until sixteen weeks. Rabies vaccination is given at twelve weeks or older.",
        },
        {
          q: "Are there any side effects from vaccines?",
          a: "Mild lethargy or slight swelling at the injection site for a day or two is common. Serious reactions are rare. Pets are monitored for fifteen minutes after vaccination.",
        },
        {
          q: "My adult dog has never been vaccinated. Can we start now?",
          a: "Yes. Adult pets can start a primary vaccination series at any age. We create a catch-up schedule to bring them fully up to date safely.",
        },
        {
          q: "How often are boosters needed?",
          a: "Core vaccines are typically boosted annually or every three years depending on the vaccine. Deworming is recommended every three months for most pets.",
        },
        {
          q: "Do you provide vaccination certificates for travel?",
          a: "Yes. We issue official rabies certificates and can prepare all required documentation for domestic or international travel.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Combine vaccines with a full health check",
          icon: FaHeart,
        },
        {
          name: "Spay Neuter and Surgery",
          href: "/our-services/surgery-service",
          description: "Health screening before procedures",
          icon: FaCut,
        },
        {
          name: "House and Farm Visits",
          href: "/our-services/housecalls-service",
          description: "Vaccines delivered to your home",
          icon: FaTruck,
        },
      ]}
    />
  );
}
