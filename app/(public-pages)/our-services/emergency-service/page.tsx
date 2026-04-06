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
      tagline="When every minute counts."
      heroImage="https://placedog.net/456"
      heroImageAlt="Veterinary emergency treatment in progress"
      isEmergency
      intro={[
        "Emergencies don't wait for business hours — and neither do we. Our on-call veterinary team is available 24 hours a day, 7 days a week for critical and life-threatening cases. If your pet is in distress, call our emergency line immediately and we'll guide you through first-aid steps while we prepare for your arrival.",
        "Common emergencies we handle include road traffic accidents, poisoning and toxin ingestion, difficulty breathing, seizures, severe vomiting or diarrhoea (especially with blood), bloat (GDV), eye injuries, bite wounds, suspected broken bones, and collapse or sudden inability to walk.",
        "Our emergency setup includes IV fluid therapy, oxygen supplementation, emergency surgical capability, a comprehensive pharmacy of critical-care medications, and in-house diagnostics (blood work and X-ray) available around the clock. We stabilise your pet first, then work through diagnostics methodically to identify the underlying cause.",
        "If a case requires specialist referral — for example, advanced imaging (CT/MRI) or specialist surgery — we coordinate the transfer, share all records electronically, and follow up until your pet is safely in specialist care. You're never left navigating the system alone.",
      ]}
      highlights={[
        {
          icon: FaPhoneAlt,
          title: "24/7 emergency phone line",
          description:
            "One call connects you to an on-call vet who can assess urgency, talk you through first aid, and mobilise the team.",
        },
        {
          icon: FaAmbulance,
          title: "Rapid triage & stabilisation",
          description:
            "On arrival, your pet is triaged immediately — pain relief, IV access, oxygen, and bleeding control take priority.",
        },
        {
          icon: FaTint,
          title: "IV fluid & blood products",
          description:
            "Crystalloids, colloids, and emergency blood transfusion capability for shock, dehydration, and severe blood loss.",
        },
        {
          icon: FaLungs,
          title: "Oxygen therapy",
          description:
            "Flow-by oxygen, nasal cannula, and oxygen cage for pets in respiratory distress — from asthma attacks to pneumonia.",
        },
        {
          icon: FaBolt,
          title: "Emergency surgery",
          description:
            "Surgical capability on standby — GDV decompression, wound repair, C-sections, foreign body removal, and trauma surgery.",
        },
        {
          icon: FaHandHoldingMedical,
          title: "Specialist referral network",
          description:
            "If your pet needs advanced care beyond our scope, we coordinate transfer and share records instantly.",
        },
      ]}
      includes={[
        "24/7 telephone triage & first-aid guidance",
        "Immediate pain management on arrival",
        "IV catheter placement & fluid therapy",
        "Oxygen supplementation",
        "Emergency blood work (CBC, chemistry)",
        "Emergency X-rays",
        "Wound management & stabilisation",
        "Emergency surgical capability",
        "Toxin decontamination protocols",
        "Post-emergency follow-up visit",
      ]}
      process={[
        {
          step: 1,
          title: "Call the emergency line",
          description:
            "Call +254 700 000 000. An on-call vet assesses the situation and gives you immediate first-aid instructions.",
        },
        {
          step: 2,
          title: "Arrival & triage",
          description:
            "On arrival, your pet is assessed immediately. Pain relief, IV access, and stabilisation start right away.",
        },
        {
          step: 3,
          title: "Diagnostics & treatment",
          description:
            "Blood work and imaging are run urgently. The vet explains findings and discusses treatment options with you.",
        },
        {
          step: 4,
          title: "Monitoring & discharge",
          description:
            "Your pet is monitored until stable. We discharge with clear home-care instructions and schedule a follow-up.",
        },
      ]}
      pricingNote="Emergency consultation from KSh 3,000 (after-hours surcharge applies). Treatment costs depend on the case — we discuss all costs transparently before proceeding with non-life-saving interventions."
      faqs={[
        {
          q: "What counts as an emergency?",
          a: "Any situation where your pet's life, breathing, or mobility is at immediate risk: road accidents, poisoning, difficulty breathing, seizures, severe bleeding, collapse, bloat, inability to urinate, prolonged labour, or eye injuries. When in doubt, call — we'd rather assess and reassure than have you wait too long.",
        },
        {
          q: "What should I do while driving to the clinic?",
          a: "Keep your pet warm and as still as possible. If there's bleeding, apply gentle pressure with a clean cloth. Don't give any medications unless the vet on the phone advises it. Drive carefully — your safety matters too.",
        },
        {
          q: "Is there an extra charge for after-hours emergencies?",
          a: "Yes, an after-hours surcharge applies to cover on-call staffing. The consultation fee is discussed on arrival. We always prioritise stabilisation before discussing non-urgent costs.",
        },
        {
          q: "Can you handle poisoning cases?",
          a: "Yes. We carry activated charcoal, emetics, and specific antidotes for common toxins (rat poison, chocolate, lilies, tick/flea product overdose, human medications). Time is critical — call us immediately if you suspect poisoning.",
        },
        {
          q: "What if my pet needs a specialist?",
          a: "If a case is beyond our capabilities (e.g., specialist surgery, MRI, ventilator support), we stabilise your pet and coordinate transfer to a specialist facility in Nairobi. We share all records and follow up on your pet's progress.",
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
          name: "House & Farm Visits",
          href: "/our-services/housecalls-service",
          description: "Emergency farm calls",
          icon: FaTruck,
        },
      ]}
    />
  );
}
