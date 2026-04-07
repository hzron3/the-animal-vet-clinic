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
      title="Spay Neuter and Surgery"
      tagline="Skilled hands, safe procedures, faster recovery"
      heroImage="/gallery/surgery-1.jpg"
      heroImageAlt="Veterinary surgical suite at The Animal Doctor"
      intro={[
        "Surgery can be a stressful experience for pets and owners alike. Our goal is to make every procedure as safe and comfortable as possible, guiding you from the pre-operative consultation to full recovery.",
        "Our surgical suite is equipped with state-of-the-art anaesthetic monitoring including pulse oximetry, capnography, electrocardiography, and blood pressure measurement. Heated tables maintain optimal body temperature and a dedicated recovery ward ensures your pet awakens safely under the watch of a trained veterinary nurse.",
        "Spaying and neutering are routine procedures with far-reaching health benefits. Beyond preventing unwanted litters, sterilisation reduces the risk of mammary tumors, uterine infections, testicular cancer, and injuries from roaming. We recommend spaying or neutering most pets between six and twelve months of age, adjusted for breed and size.",
        "We also perform a wide range of soft tissue surgeries including mass removals, wound repairs, abscess drainage, foreign body extraction, bladder stone removal, and eye surgeries. Each patient undergoes thorough pre-operative blood screening, a tailored anaesthetic plan, multi-layered pain management, and a clear take-home recovery guide to ensure the best outcomes.",
      ]}
      highlights={[
        {
          icon: FaHeartbeat,
          title: "Continuous vital monitoring",
          description:
            "Heart rate, oxygen levels, carbon dioxide, blood pressure, and body temperature are monitored throughout the procedure for safety and precision.",
        },
        {
          icon: FaFlask,
          title: "Pre-surgical blood evaluation",
          description:
            "Blood tests ensure the kidneys, liver, and blood cells are ready for anaesthesia and help identify potential risks before surgery begins.",
        },
        {
          icon: FaThermometerHalf,
          title: "Heated surgery tables",
          description:
            "Maintaining body warmth reduces complications and supports faster recovery after surgery.",
        },
        {
          icon: FaPills,
          title: "Comprehensive pain management",
          description:
            "We combine local anaesthesia, systemic pain relief, and anti-inflammatory medication so your pet remains comfortable throughout and after surgery.",
        },
        {
          icon: FaBed,
          title: "Supervised recovery ward",
          description:
            "Pets wake up in a calm, warm environment with trained nurses monitoring their recovery until they are ready to return home.",
        },
        {
          icon: FaUserMd,
          title: "Clear post-operative guidance",
          description:
            "Each surgery comes with a printed recovery plan, medication schedule, wound-care instructions, and a complimentary follow-up suture check.",
        },
      ]}
      includes={[
        "Pre-operative consultation and evaluation",
        "Complete blood work including complete blood count and chemistry panel",
        "Intravenous catheter and fluid therapy",
        "General anaesthesia with continuous monitoring",
        "The surgical procedure tailored to your pet",
        "Intra-operative pain relief",
        "Observation in the recovery ward",
        "Take-home medications including pain relief and antibiotics",
        "E-collar or protective suit if required",
        "Complimentary post-operative suture check",
      ]}
      process={[
        {
          step: 1,
          title: "Consultation and pre-operative assessment",
          description:
            "We evaluate your pet, discuss the planned procedure, perform necessary blood work, and answer all your questions to ensure peace of mind.",
        },
        {
          step: 2,
          title: "Day of surgery",
          description:
            "Drop off your pet in the morning after fasting. We prepare, administer anaesthesia, and carry out the surgery with full monitoring throughout.",
        },
        {
          step: 3,
          title: "Recovery and discharge",
          description:
            "Pets wake up safely in our supervised ward. We call you with updates, explain home care, and provide all medications before you take your pet home.",
        },
        {
          step: 4,
          title: "Post-operative follow-up",
          description:
            "Return in ten to fourteen days for suture removal and final wound assessment. This visit is included in the surgical fee.",
        },
      ]}
      pricingNote="Spay and neuter procedures start from KSh 5,000 for cats and KSh 8,000 for dogs. Soft tissue surgeries are quoted individually after consultation. Prices include blood work, anaesthesia, monitoring, and post-operative follow-up."
      gallery={[
        { src: "/gallery/surgery-1.jpg", alt: "Surgical suite preparation" },
        {
          src: "/gallery/surgery-2.jpg",
          alt: "Monitoring pet during surgery",
        },
        {
          src: "/gallery/surgery-3.jpg",
          alt: "Recovery ward with attentive nurse",
        },
        {
          src: "/gallery/surgery-4.jpg",
          alt: "Pet leaving clinic after successful surgery",
        },
      ]}
      faqs={[
        {
          q: "What is the best age for spaying or neutering?",
          a: "Most pets benefit from sterilisation between six and twelve months. The ideal timing depends on breed, size, and individual health. Large breeds may benefit from a slightly later procedure. We advise during consultation.",
        },
        {
          q: "Is anaesthesia safe for my pet?",
          a: "Modern anaesthesia in veterinary medicine is very safe. Pre-surgical blood work checks organ function, and we monitor vital signs continuously. Serious complications are rare.",
        },
        {
          q: "How long does recovery take?",
          a: "Most pets return to normal activity within ten to fourteen days after spay or neuter surgery. More complex procedures have longer recovery times. Activity should be limited and an e-collar used to protect the wound.",
        },
        {
          q: "Can I visit my pet during recovery?",
          a: "Pets recover fastest in a quiet environment. In-ward visits are not allowed, but we provide updates and photos when your pet is awake and comfortable.",
        },
        {
          q: "What happens if there is an emergency during surgery?",
          a: "We have emergency medications, oxygen, and resuscitation equipment ready. Our team is trained in veterinary CPR and we will contact you immediately if anything unexpected occurs.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Pre-surgical health assessment",
          icon: FaHeart,
        },
        {
          name: "Lab and Diagnostics",
          href: "/our-services/diagnostics-service",
          description: "Blood work and imaging",
          icon: FaFlask,
        },
        {
          name: "Emergency and Critical Care",
          href: "/our-services/emergency-service",
          description: "Rapid response emergency surgery",
          icon: MdEmergency,
        },
      ]}
    />
  );
}
