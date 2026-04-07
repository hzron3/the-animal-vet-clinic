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
      title="House and Farm Visits"
      tagline="Quality veterinary care delivered to your doorstep"
      heroImage="/gallery/house-farm-visits-1.jpg"
      heroImageAlt="Mobile veterinary unit on a farm visit in Kiambu"
      intro={[
        "Some pets experience extreme stress in a clinic setting and some animals cannot be transported safely. Our mobile veterinary unit brings the same level of care we provide in-clinic directly to your home or farm anywhere in Nairobi or the surrounding counties.",
        "House visits are ideal for senior pets with limited mobility, multi-pet households where transporting all animals is difficult, highly anxious or aggressive pets who are calmer in familiar surroundings, and end-of-life care where comfort and dignity are paramount. We provide wellness exams, vaccinations, blood sample collection, wound treatment, and minor procedures at your location.",
        "Farm and livestock visits focus on herd health management, vaccination campaigns, reproductive services such as pregnancy diagnosis and artificial insemination, hoof and horn care, mastitis treatment, and diagnosis of common diseases in cattle, goats, sheep, and poultry. Our mobile team carries portable diagnostic tools including centrifuges, rapid test kits, and mobile ultrasound so many results are available immediately on-site.",
        "We currently serve all areas of Nairobi, Kiambu County, Thika, Limuru, Machakos, and Kajiado. Farm visits are scheduled from Monday to Saturday, while pet house visits can be arranged any day with twenty-four-hour notice.",
      ]}
      highlights={[
        {
          icon: FaHome,
          title: "Pet visits across Nairobi",
          description:
            "Wellness exams, vaccinations, blood sampling, wound care, and end-of-life support provided in the comfort of your home.",
        },
        {
          icon: FaSeedling,
          title: "Farm visits across Central Kenya",
          description:
            "Herd health checks, disease investigations, vaccination campaigns, and reproductive services for cattle, goats, sheep, and poultry.",
        },
        {
          icon: FaBriefcaseMedical,
          title: "Portable diagnostics on-site",
          description:
            "Mobile ultrasound, centrifuge, rapid blood tests, and treatment kits allow us to diagnose and start treatment in a single visit.",
        },
        {
          icon: FaMapMarkedAlt,
          title: "Extensive coverage area",
          description:
            "Nairobi, Kiambu, Thika, Limuru, Machakos, and Kajiado. Reach out to confirm if your location is included.",
        },
        {
          icon: MdElderly,
          title: "Senior and palliative care",
          description:
            "For older pets who find travel stressful, we bring gentle examinations and pain management directly to them at home.",
        },
        {
          icon: FaHorseHead,
          title: "Expertise with large animals",
          description:
            "Our farm veterinary team has extensive experience with dairy and beef cattle, goats, sheep, and poultry, providing field care with professionalism and efficiency.",
        },
      ]}
      includes={[
        "Wellness examinations at your home",
        "Vaccinations and deworming for pets and livestock",
        "Blood sample collection for laboratory analysis",
        "Wound care and bandaging",
        "Microchipping for pets",
        "Herd health assessments and treatment plans",
        "Pregnancy diagnosis using ultrasound or palpation",
        "Artificial insemination services for cattle",
        "Horn care and hoof trimming",
        "End-of-life euthanasia with compassionate support",
      ]}
      process={[
        {
          step: 1,
          title: "Schedule your visit",
          description:
            "Call, message, or book online. Share details about your animals, location, and the services needed and we will confirm a suitable visit window.",
        },
        {
          step: 2,
          title: "We arrive fully prepared",
          description:
            "Our mobile unit comes equipped with medications, diagnostic tools, vaccines, and minor surgical kits to provide comprehensive care.",
        },
        {
          step: 3,
          title: "On-site veterinary care",
          description:
            "Examinations, treatments, and sample collection are performed on your property. Portable tests provide immediate results where possible.",
        },
        {
          step: 4,
          title: "Report and follow-up",
          description:
            "You receive a detailed written report along with lab results via email or WhatsApp and a recommended follow-up plan if required.",
        },
      ]}
      pricingNote="Pet house visits start at KSh 3,500 in Nairobi including consultation and mileage. Farm visits are quoted based on herd size, required services, and travel distance. Group vaccination campaigns are charged per head with discounted rates for large numbers."
      gallery={[
        {
          src: "/gallery/house-farm-visits-2.jpg",
          alt: "Veterinarian examining cattle on a farm in Kiambu",
        },
        {
          src: "/gallery/house-farm-visits-1.jpg",
          alt: "Mobile ultrasound pregnancy check in progress",
        },
        {
          src: "/gallery/house-farm-visits.jpg",
          alt: "Senior dog receiving home care visit",
        },
        {
          src: "/gallery/house-farm-visits-2.jpg",
          alt: "Vaccination campaign for poultry on a farm",
        },
      ]}
      faqs={[
        {
          q: "How far do you travel for house calls?",
          a: "We serve all areas of Nairobi, Kiambu County, Thika, Limuru, Machakos, and Kajiado. If you are outside these regions, contact us as we may be able to arrange a visit or recommend a trusted local veterinary provider.",
        },
        {
          q: "Can you perform surgery during a house call?",
          a: "Minor procedures such as wound suturing and abscess drainage can be done at home. Major surgeries require our clinic where sterile equipment and full monitoring are available. We advise you on the best approach during booking.",
        },
        {
          q: "How should I prepare for a farm visit?",
          a: "Ensure the animals needing care are in a crush or secure pen. Provide access to clean water and inform us of any vaccinations or treatments needed so we bring the correct supplies.",
        },
        {
          q: "Do you provide end-of-life care at home?",
          a: "Yes. We conduct compassionate end-of-life care for pets in familiar surroundings with dignity, support for family members, and guidance for aftercare.",
        },
        {
          q: "Is a house call more expensive than visiting the clinic?",
          a: "A travel fee is added to cover distance and time. However, for multi-pet households or farm herds, mobile visits are often more convenient and cost effective than transporting all animals individually.",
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
          name: "Vaccinations and Deworming",
          href: "/our-services/vaccinations-service",
          description: "On-farm vaccination campaigns",
          icon: FaShieldAlt,
        },
        {
          name: "Emergency and Critical Care",
          href: "/our-services/emergency-service",
          description: "Rapid response farm visits for urgent cases",
          icon: MdEmergency,
        },
      ]}
    />
  );
}
