"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaFlask,
  FaHeart,
  FaCut,
  FaTooth,
  FaMicroscope,
  FaXRay,
  FaVial,
  FaClock,
  FaHandshake,
  FaLaptopMedical,
} from "react-icons/fa";
import { MdEmergency } from "react-icons/md";

export default function DiagnosticsPage() {
  return (
    <ServicePageLayout
      badge="Diagnostics"
      badgeIcon={FaFlask}
      title="Lab & Diagnostics"
      tagline="Answers in minutes, not days."
      heroImage="https://placedog.net/503"
      heroImageAlt="Veterinarian reviewing lab results on screen"
      intro={[
        "When your pet is unwell, waiting days for test results is stressful — for you and your animal. Our in-house diagnostic lab is designed to deliver most results within 30 minutes, so we can diagnose accurately and start treatment on the same visit.",
        "We run complete blood counts (CBC), blood chemistry panels (kidney, liver, glucose, electrolytes), urinalysis, faecal parasite screens, and skin scrapes on-site. For more specialised tests — hormonal assays, histopathology, culture and sensitivity — we partner with accredited reference laboratories in Nairobi with next-day turnaround.",
        "Our imaging suite includes digital X-ray (radiography) for bones, chest, and abdominal assessment, plus ultrasound for soft-tissue evaluation. Ultrasound is particularly valuable for pregnancy confirmation, cardiac screening, abdominal organ checks, and guided sampling of suspicious masses.",
        "Diagnostics aren't just for sick pets. Pre-surgical blood work ensures your pet is safe for anaesthesia. Wellness blood panels for senior pets catch kidney disease, diabetes, and thyroid problems months before symptoms appear. The earlier we detect, the better the outcome.",
      ]}
      highlights={[
        {
          icon: FaClock,
          title: "Results in 30 minutes",
          description:
            "CBC, chemistry, and urinalysis results are ready while you wait — no second visit needed for most cases.",
        },
        {
          icon: FaMicroscope,
          title: "In-house lab equipment",
          description:
            "Haematology analyser, chemistry analyser, centrifuge, microscope, and refractometer — all on-site.",
        },
        {
          icon: FaXRay,
          title: "Digital X-ray",
          description:
            "High-resolution radiographs of bones, chest, and abdomen with instant image availability and easy sharing.",
        },
        {
          icon: FaLaptopMedical,
          title: "Ultrasound imaging",
          description:
            "Real-time soft-tissue assessment for pregnancies, cardiac evaluation, abdominal organs, and mass sampling.",
        },
        {
          icon: FaVial,
          title: "Comprehensive test menu",
          description:
            "Blood, urine, faecal, skin, ear cytology, and more. If we can't run it in-house, our reference lab can.",
        },
        {
          icon: FaHandshake,
          title: "Reference lab partnerships",
          description:
            "For histopathology, hormonal panels, and culture/sensitivity — samples are couriered daily with next-day results.",
        },
      ]}
      includes={[
        "Complete blood count (CBC)",
        "Blood chemistry panel (renal, hepatic, glucose)",
        "Urinalysis (dipstick, SG, sediment)",
        "Faecal parasite screening",
        "Skin scrapes & ear cytology",
        "Digital X-ray (2–3 views)",
        "Abdominal / cardiac ultrasound",
        "Fine-needle aspirate & cytology",
        "Pre-surgical anaesthetic screening",
        "Reference lab send-outs (next-day)",
      ]}
      process={[
        {
          step: 1,
          title: "Clinical examination",
          description:
            "The vet examines your pet first — diagnostics are guided by clinical findings, not ordered blindly.",
        },
        {
          step: 2,
          title: "Sample collection",
          description:
            "Blood, urine, or other samples are collected gently. Most pets tolerate this very well with minimal stress.",
        },
        {
          step: 3,
          title: "In-house analysis",
          description:
            "Samples are processed immediately. Results appear on-screen in 10–30 minutes depending on the test.",
        },
        {
          step: 4,
          title: "Diagnosis & treatment plan",
          description:
            "The vet walks you through results in plain language, explains the diagnosis, and starts treatment the same day.",
        },
      ]}
      pricingNote="CBC from KSh 1,500. Chemistry panel from KSh 2,500. X-rays from KSh 3,000 (2 views). Ultrasound from KSh 4,000. Bundled wellness panels available at discounted rates."
      gallery={[
        {
          src: "https://placedog.net/503",
          alt: "In-house haematology analyser",
        },
        {
          src: "https://placedog.net/504",
          alt: "Digital X-ray of a dog's chest",
        },
        { src: "https://placedog.net/505", alt: "Ultrasound scan in progress" },
        {
          src: "https://placedog.net/506",
          alt: "Vet explaining results to pet owner",
        },
      ]}
      faqs={[
        {
          q: "Why does my pet need blood work if it seems healthy?",
          a: "Wellness blood panels can reveal kidney disease, liver problems, diabetes, and anaemia before any symptoms appear. This is especially important for senior pets (7+) and before any surgery involving anaesthesia.",
        },
        {
          q: "Does blood collection hurt my pet?",
          a: "It's similar to a human blood draw — a brief needle prick. Most pets tolerate it very well with gentle restraint. We can use numbing cream for anxious patients.",
        },
        {
          q: "How quickly will I get results?",
          a: "In-house tests (CBC, chemistry, urinalysis) are typically ready in 15–30 minutes. Reference lab tests (histopathology, hormones) take 1–3 business days.",
        },
        {
          q: "Can you email me the results?",
          a: "Absolutely. We'll walk you through the results in person and can email or WhatsApp a copy of the report for your records.",
        },
        {
          q: "Does my pet need to fast before blood work?",
          a: "For most chemistry panels, we recommend fasting for 8–12 hours (water is fine). We'll advise you when you book the appointment.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Add diagnostics to your check-up",
          icon: FaHeart,
        },
        {
          name: "Spay, Neuter & Surgery",
          href: "/our-services/surgery-service",
          description: "Pre-surgical screening",
          icon: FaCut,
        },
        {
          name: "Emergency & Critical Care",
          href: "/our-services/emergency-service",
          description: "Rapid diagnostics for emergencies",
          icon: MdEmergency,
        },
      ]}
    />
  );
}
