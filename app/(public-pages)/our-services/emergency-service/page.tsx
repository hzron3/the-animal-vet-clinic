"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaCut,
  FaFlask,
  FaTruck,
  FaPhoneAlt,
  FaAmbulance,
  FaLungs,
  FaTint,
  FaHeartbeat,
  FaBolt,
  FaHandHoldingMedical,
} from "react-icons/fa";
import { MdEmergency } from "react-icons/md";

export default function EmergencyPage() {
  return (
    <ServicePageLayout
      badge="24/7 Emergency"
      badgeIcon={MdEmergency}
      title="Emergency & Critical Care"
      tagline="When every minute counts for your pet."
      heroImage="/gallery/critical-care.jpg"
      heroImageAlt="Veterinary emergency treatment in progress"
      isEmergency
      intro={[
        "Pet emergencies can happen any time — and we are here 24/7. Our on-call veterinary team in South B is ready for life-threatening situations. Call our emergency line immediately, and we will guide you with first-aid instructions while preparing for your arrival.",
        "We handle urgent situations like severe trauma, poisoning, difficulty breathing, seizures, collapse, severe vomiting or diarrhoea, bloat (GDV), eye injuries, and broken bones.",
        "Our emergency setup includes IV fluid therapy, oxygen supplementation, critical-care medications, in-house diagnostics (blood work, X-ray) and immediate stabilisation. We prioritise saving lives while identifying the root cause.",
        "If a case needs specialist care beyond our clinic, we coordinate referrals, share all records electronically, and ensure your pet transitions safely. You are never alone during an emergency.",
      ]}
      highlights={[
        {
          icon: FaPhoneAlt,
          title: "24/7 emergency hotline",
          description:
            "Call anytime to speak with an on-call vet who assesses urgency, guides first aid, and mobilises the team.",
        },
        {
          icon: FaAmbulance,
          title: "Rapid triage & stabilisation",
          description:
            "On arrival, pets are triaged immediately — pain relief, IV access, oxygen, and bleeding control are priority.",
        },
        {
          icon: FaTint,
          title: "IV fluids & transfusions",
          description:
            "Crystalloids, colloids, and emergency blood transfusions available for shock, dehydration, or blood loss.",
        },
        {
          icon: FaLungs,
          title: "Oxygen therapy",
          description:
            "Flow-by oxygen, nasal cannula, and oxygen cage for pets with respiratory distress.",
        },
        {
          icon: FaBolt,
          title: "Emergency surgery",
          description:
            "GDV decompression, wound repair, foreign body removal, trauma surgery, and other urgent procedures.",
        },
        {
          icon: FaHandHoldingMedical,
          title: "Specialist referral network",
          description:
            "We coordinate transfers to specialist facilities when needed and share all records for seamless care.",
        },
      ]}
      includes={[
        "24/7 telephone triage & first-aid guidance",
        "Immediate pain management on arrival",
        "IV catheter placement & fluids",
        "Oxygen supplementation",
        "Emergency blood work (CBC, chemistry)",
        "Emergency X-rays",
        "Wound management & stabilisation",
        "Emergency surgical capability",
        "Toxin treatment protocols",
        "Post-emergency follow-up",
      ]}
      process={[
        {
          step: 1,
          title: "Call the emergency line",
          description:
            "Call +254 700 000 000. An on-call vet will assess your pet and guide you with first-aid instructions.",
        },
        {
          step: 2,
          title: "Arrival & triage",
          description:
            "Upon arrival, your pet is assessed immediately. Stabilisation and pain management begin right away.",
        },
        {
          step: 3,
          title: "Diagnostics & treatment",
          description:
            "Urgent blood work and imaging are performed. The vet explains findings and treatment options.",
        },
        {
          step: 4,
          title: "Monitoring & discharge",
          description:
            "Your pet is monitored until stable and discharged with clear home-care instructions and follow-up advice.",
        },
      ]}
      pricingNote="Emergency consultation from KSh 3,000 (after-hours surcharge applies). Treatment costs depend on the case — all non-life-saving interventions are discussed upfront."
      faqs={[
        {
          q: "What counts as an emergency?",
          a: "Any situation threatening your pet’s life, breathing, or mobility: accidents, poisoning, seizures, collapse, bloat, severe bleeding, or inability to walk. When unsure, call immediately.",
        },
        {
          q: "What should I do while driving to the clinic?",
          a: "Keep your pet warm and still. Apply gentle pressure if bleeding. Do not give medications unless instructed by the vet. Drive safely.",
        },
        {
          q: "Are there extra charges after hours?",
          a: "Yes, after-hours surcharges cover on-call staffing. We prioritise stabilisation before discussing non-urgent costs.",
        },
        {
          q: "Can you manage poisoning cases?",
          a: "Yes. We have activated charcoal, emetics, and specific antidotes for common toxins. Call immediately — timing is critical.",
        },
        {
          q: "What if my pet needs a specialist?",
          a: "If advanced care is required, we stabilise and coordinate transfer to specialist facilities in Nairobi, sharing all records and following up.",
        },
      ]}
      related={[
        {
          name: "Spay, Neuter & Surgery",
          href: "/our-services/surgery-service",
          description: "Emergency surgical capability",
          icon: FaCut,
        },
        {
          name: "Lab & Diagnostics",
          href: "/our-services/diagnostics-service",
          description: "Rapid in-house testing",
          icon: FaFlask,
        },
        {
          name: "House Visits",
          href: "/our-services/housecalls-service",
          description: "Emergency home visits for pets",
          icon: FaTruck,
        },
      ]}
    />
  );
}
