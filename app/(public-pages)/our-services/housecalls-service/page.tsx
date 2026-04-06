"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaHeart,
  FaShieldAlt,
  FaFlask,
  FaTruck,
  FaMapMarkedAlt,
  FaBriefcaseMedical,
  FaHome,
  FaSeedling,
  FaDove,
  FaHorseHead,
} from "react-icons/fa";
import { MdEmergency, MdElderly } from "react-icons/md";

export default function HousecallsPage() {
  return (
    <ServicePageLayout
      badge="Mobile vet"
      badgeIcon={FaTruck}
      title="House & Farm Visits"
      tagline="Quality vet care, delivered to your doorstep."
      heroImage="https://placedog.net/250"
      heroImageAlt="Mobile veterinary unit on a farm visit in Kiambu"
      intro={[
        "Some pets get dangerously stressed in a clinic setting — and some patients simply can't be transported. Our mobile veterinary unit brings the same standard of care we deliver in-clinic directly to your home or farm, wherever you are in Nairobi or the surrounding counties.",
        "House calls for pets are ideal for senior animals with mobility issues, multi-pet households where bringing everyone in is impractical, aggressive or highly anxious pets that behave better in their own territory, and end-of-life care where comfort and dignity matter most. We can perform wellness exams, vaccinations, blood draws, wound care, and even minor procedures at your home.",
        "Farm and livestock visits cover herd health assessments, vaccination drives, reproductive services (pregnancy diagnosis, artificial insemination), dehorning, hoof trimming, mastitis treatment, and diagnosis of common cattle, goat, sheep, and poultry diseases. We bring portable diagnostic equipment — including a centrifuge, rapid test kits, and a mobile ultrasound — so many results are available on-site.",
        "We currently serve Nairobi (all areas), Kiambu County, Thika, Limuru, Machakos, and Kajiado. Farm visits are scheduled Monday to Saturday; pet house calls can be arranged any day with 24-hour notice.",
      ]}
      highlights={[
        {
          icon: FaHome,
          title: "Pet house calls across Nairobi",
          description:
            "Wellness exams, vaccinations, blood draws, wound care, and end-of-life support — in the comfort of home.",
        },
        {
          icon: FaSeedling,
          title: "Farm visits across Central Kenya",
          description:
            "Herd health, disease investigation, reproductive services, and vaccination drives for cattle, goats, sheep, and poultry.",
        },
        {
          icon: FaBriefcaseMedical,
          title: "Portable diagnostics on-site",
          description:
            "Mobile ultrasound, centrifuge, rapid blood tests, and treatment kits — so we diagnose and treat in one visit.",
        },
        {
          icon: FaMapMarkedAlt,
          title: "Wide coverage area",
          description:
            "Nairobi, Kiambu, Thika, Limuru, Machakos, and Kajiado. Contact us to check if your area is covered.",
        },
        {
          icon: MdElderly,
          title: "Senior & palliative care",
          description:
            "For older pets who find travel distressing, we bring gentle examinations and pain management to their bed.",
        },
        {
          icon: FaHorseHead,
          title: "Large animal expertise",
          description:
            "Our farm vet team has years of field experience with dairy cattle, beef herds, goats, sheep, and poultry flocks.",
        },
      ]}
      includes={[
        "Wellness exams at home",
        "Vaccinations & deworming (pets & livestock)",
        "Blood sample collection for lab work",
        "Wound treatment & bandaging",
        "Microchipping",
        "Herd health assessments",
        "Pregnancy diagnosis (ultrasound & palpation)",
        "Artificial insemination (cattle)",
        "Dehorning & hoof trimming",
        "End-of-life euthanasia & support",
      ]}
      process={[
        {
          step: 1,
          title: "Book the visit",
          description:
            "Call, WhatsApp, or book online. Describe the animals, location, and what you need — we'll confirm a visit window.",
        },
        {
          step: 2,
          title: "We come to you",
          description:
            "Our mobile unit arrives fully stocked with medications, diagnostics, vaccines, and surgical kits.",
        },
        {
          step: 3,
          title: "On-site care",
          description:
            "Examinations, treatments, and sample collection happen on your property. Results for portable tests are available immediately.",
        },
        {
          step: 4,
          title: "Report & follow-up",
          description:
            "You receive a written visit report, any lab results by email/WhatsApp, and a follow-up plan if needed.",
        },
      ]}
      pricingNote="Pet house calls from KSh 3,500 (Nairobi) — includes consultation and mileage. Farm visits quoted based on herd size, services required, and distance. Group vaccination drives are discounted per head."
      gallery={[
        {
          src: "https://placedog.net/251",
          alt: "Vet examining cattle on a Kiambu farm",
        },
        {
          src: "https://placedog.net/252",
          alt: "Mobile ultrasound pregnancy check",
        },
        { src: "https://placedog.net/253", alt: "Home visit for a senior dog" },
        { src: "https://placedog.net/254", alt: "Poultry vaccination drive" },
      ]}
      faqs={[
        {
          q: "How far do you travel for house calls?",
          a: "We cover all of Nairobi, Kiambu County, Thika, Limuru, Machakos, and Kajiado. If you're outside these areas, contact us — we may still be able to arrange a visit or recommend a local vet.",
        },
        {
          q: "Can you perform surgery during a house call?",
          a: "We can perform minor procedures at home (wound suturing, abscess drainage). Major surgeries require our clinic's sterile environment and monitoring equipment. We'll advise during the consultation.",
        },
        {
          q: "How do I prepare for a farm visit?",
          a: "Have the animals you want examined in a crush or pen ready before arrival. Ensure there's clean water available. If you need specific vaccinations, let us know in advance so we bring the right stock.",
        },
        {
          q: "Do you offer end-of-life euthanasia at home?",
          a: "Yes. We believe that when the time comes, your pet deserves to be in a familiar, comfortable place surrounded by family. We handle the entire process with compassion and dignity, including aftercare arrangements.",
        },
        {
          q: "Is it more expensive than coming to the clinic?",
          a: "There is a mileage/visit fee on top of the standard consultation to cover travel time and transport. However, for multi-pet households or farm herds, house visits are often more cost-effective than transporting all animals individually.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Available as a house call",
          icon: FaHeart,
        },
        {
          name: "Vaccinations & Deworming",
          href: "/our-services/vaccinations-service",
          description: "On-farm vaccination drives",
          icon: FaShieldAlt,
        },
        {
          name: "Emergency & Critical Care",
          href: "/our-services/emergency-service",
          description: "Urgent farm calls available",
          icon: MdEmergency,
        },
      ]}
    />
  );
}
