"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaCut,
  FaHeart,
  FaFlask,
  FaTooth,
  FaHeartbeat,
  FaThermometerHalf,
  FaUserMd,
  FaBed,
  FaPills,
  FaShieldAlt,
} from "react-icons/fa";
import { MdEmergency } from "react-icons/md";

export default function SurgeryPage() {
  return (
    <ServicePageLayout
      badge="Surgical services"
      badgeIcon={FaCut}
      title="Spay, Neuter & Surgery"
      tagline="Skilled hands. Safe procedures. Faster recovery."
      heroImage="https://placedog.net/200"
      heroImageAlt="Veterinary surgical suite at The Animal Doctor"
      intro={[
        "Surgery is often the most anxiety-inducing part of pet ownership — for you and your animal. Our goal is to make the experience as safe, transparent, and comfortable as possible, from the pre-operative consultation through to the final suture check.",
        "Our surgical suite is equipped with modern anaesthetic monitoring (pulse oximetry, capnography, ECG, blood pressure), heated surgery tables to maintain body temperature, and a dedicated recovery ward where your pet wakes up under the watch of a trained veterinary nurse.",
        "Spaying and neutering are among the most common procedures we perform. Beyond preventing unwanted litters, sterilisation significantly reduces the risk of mammary tumours, pyometra (a life-threatening uterine infection), testicular cancer, and roaming-related injuries. We recommend spaying or neutering most pets between 6 and 12 months of age.",
        "We also perform a wide range of soft-tissue surgeries — mass and tumour removals, wound repairs, abscess drainage, foreign-body extractions (yes, dogs really do swallow socks), bladder-stone removal, and eye surgeries. Every surgical patient receives a thorough pre-operative blood screen, a tailored anaesthetic plan, multi-modal pain management, and a clear take-home recovery guide.",
      ]}
      highlights={[
        {
          icon: FaHeartbeat,
          title: "Continuous vital monitoring",
          description:
            "Heart rate, oxygen saturation, CO₂, blood pressure, and temperature are tracked every minute throughout surgery.",
        },
        {
          icon: FaFlask,
          title: "Pre-surgical blood screening",
          description:
            "Every surgical patient gets blood work to ensure kidneys, liver, and blood cells can handle anaesthesia safely.",
        },
        {
          icon: FaThermometerHalf,
          title: "Heated surgery tables",
          description:
            "Maintaining core body temperature during surgery reduces complications and speeds up recovery.",
        },
        {
          icon: FaPills,
          title: "Multi-modal pain management",
          description:
            "We combine local anaesthesia, systemic painkillers, and anti-inflammatories so your pet wakes up comfortable.",
        },
        {
          icon: FaBed,
          title: "Supervised recovery ward",
          description:
            "A calm, warm, nurse-monitored space where your pet recovers before going home with you.",
        },
        {
          icon: FaUserMd,
          title: "Clear post-op guidance",
          description:
            "A printed recovery plan, medication schedule, wound-care instructions, and a free follow-up suture check.",
        },
      ]}
      includes={[
        "Pre-operative consultation",
        "Blood work (CBC + chemistry panel)",
        "IV catheter & fluid support",
        "General anaesthesia with monitoring",
        "The surgical procedure itself",
        "Intra-operative pain management",
        "Recovery ward observation",
        "Take-home medications (pain, antibiotics)",
        "E-collar / body suit if needed",
        "Free post-op suture check visit",
      ]}
      process={[
        {
          step: 1,
          title: "Consultation & blood work",
          description:
            "We assess your pet, discuss the procedure, run pre-surgical labs, and answer all your questions.",
        },
        {
          step: 2,
          title: "Day of surgery",
          description:
            "Drop off in the morning (fasted). We prep, administer anaesthesia, and perform the procedure with full monitoring.",
        },
        {
          step: 3,
          title: "Recovery & discharge",
          description:
            "Your pet wakes up in our supervised ward. We call you when they're ready, explain home care, and send medications.",
        },
        {
          step: 4,
          title: "Post-op check",
          description:
            "Return in 10–14 days for suture removal and a final wound check — included in the surgical fee.",
        },
      ]}
      pricingNote="Spay/neuter from KSh 5,000 (cats) / KSh 8,000 (dogs). Soft-tissue surgeries quoted individually after consultation. All prices include blood work, anaesthesia, monitoring, and post-op check."
      gallery={[
        { src: "https://placedog.net/201", alt: "Surgical suite preparation" },
        {
          src: "https://placedog.net/202",
          alt: "Anaesthetic monitoring during procedure",
        },
        {
          src: "https://placedog.net/203",
          alt: "Post-operative recovery ward",
        },
        {
          src: "https://placedog.net/204",
          alt: "Pet discharged after successful surgery",
        },
      ]}
      faqs={[
        {
          q: "What age should I spay or neuter my pet?",
          a: "We generally recommend between 6 and 12 months, but the ideal timing depends on breed, size, and health. Large-breed dogs may benefit from waiting slightly longer. We'll advise during your consultation.",
        },
        {
          q: "Is anaesthesia safe for my pet?",
          a: "Modern veterinary anaesthesia is very safe. We run pre-surgical blood work to check organ function, use the safest available drug protocols, and monitor vital signs continuously throughout. Serious complications are rare.",
        },
        {
          q: "How long is the recovery?",
          a: "Most spay/neuter patients are back to normal activity within 10–14 days. More complex surgeries vary — we'll give you a specific timeline. Restricted activity and an e-collar are usually needed to protect the wound.",
        },
        {
          q: "Can I visit my pet during recovery?",
          a: "We find that pets recover fastest in a calm, quiet environment, so we don't allow in-ward visits. However, we'll call you with updates and send a photo when they're awake and comfortable.",
        },
        {
          q: "What if there's an emergency during surgery?",
          a: "We have emergency drugs, oxygen, and resuscitation equipment at the surgical table at all times. Our team is trained in veterinary CPR. We'll always call you immediately if anything unexpected arises.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Pre-surgical health assessments",
          icon: FaHeart,
        },
        {
          name: "Lab & Diagnostics",
          href: "/our-services/diagnostics-service",
          description: "Blood work & imaging",
          icon: FaFlask,
        },
        {
          name: "Emergency & Critical Care",
          href: "/our-services/emergency-service",
          description: "24/7 emergency surgery",
          icon: MdEmergency,
        },
      ]}
    />
  );
}
