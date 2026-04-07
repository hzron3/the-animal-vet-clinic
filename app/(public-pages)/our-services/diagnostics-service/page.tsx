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
      tagline="Answers quickly, care immediately."
      heroImage="/gallery/lab-1.jpg"
      heroImageAlt="Veterinarian reviewing lab results on screen"
      intro={[
        "Waiting for test results can be stressful for you and your pet. Our in-house diagnostic lab delivers most results within 30 minutes, so we can start treatment the same day.",
        "We perform complete blood counts, chemistry panels, urinalysis, faecal parasite tests, and skin/ear cytology on-site. Specialized tests like hormonal assays and histopathology are sent to accredited reference labs in Nairobi for next-day results.",
        "Our imaging suite offers digital X-rays and ultrasounds for bones, chest, abdomen, and soft tissue. Ultrasound helps with pregnancy checks, heart assessments, abdominal organs, and guided sampling of suspicious lumps.",
        "Diagnostics also support wellness care: pre-surgical blood work ensures safety under anaesthesia, and senior pet panels help detect kidney, liver, or thyroid issues early.",
      ]}
      highlights={[
        {
          icon: FaClock,
          title: "Quick results",
          description:
            "Most blood, urine, and faecal tests are completed while you wait — no need for a second visit.",
        },
        {
          icon: FaMicroscope,
          title: "Modern in-house lab",
          description:
            "Haematology and chemistry analysers, centrifuge, microscope, and refractometer all on-site for accurate testing.",
        },
        {
          icon: FaXRay,
          title: "Digital X-ray",
          description:
            "High-resolution radiographs of bones, chest, and abdomen with instant viewing for fast diagnosis.",
        },
        {
          icon: FaLaptopMedical,
          title: "Ultrasound imaging",
          description:
            "Real-time scans for pregnancies, heart exams, abdominal organs, and guided fine-needle sampling.",
        },
        {
          icon: FaVial,
          title: "Comprehensive test menu",
          description:
            "Blood, urine, faecal, skin, and ear cytology. If not available in-house, our reference lab covers it.",
        },
        {
          icon: FaHandshake,
          title: "Trusted lab partners",
          description:
            "Specialized tests like histopathology and hormone panels are sent to accredited labs for rapid, reliable results.",
        },
      ]}
      includes={[
        "Complete blood count (CBC)",
        "Blood chemistry panel",
        "Urinalysis",
        "Faecal parasite screening",
        "Skin & ear cytology",
        "Digital X-ray (2–3 views)",
        "Abdominal & cardiac ultrasound",
        "Fine-needle aspirate & cytology",
        "Pre-surgical screening",
        "Reference lab send-outs",
      ]}
      process={[
        {
          step: 1,
          title: "Clinical examination",
          description:
            "We assess your pet first so diagnostics are targeted and meaningful.",
        },
        {
          step: 2,
          title: "Sample collection",
          description:
            "Blood, urine, or other samples are collected gently, minimizing stress for your pet.",
        },
        {
          step: 3,
          title: "In-house analysis",
          description:
            "Samples are processed immediately, with most results ready within 10–30 minutes.",
        },
        {
          step: 4,
          title: "Diagnosis & plan",
          description:
            "Your vet explains the results, the diagnosis, and starts treatment the same day if needed.",
        },
      ]}
      pricingNote="CBC from KSh 1,500. Chemistry panel from KSh 2,500. X-rays from KSh 3,000. Ultrasound from KSh 4,000. Bundled wellness panels available at discounted rates."
      gallery={[
        { src: "/gallery/lab-1.jpg", alt: "In-house haematology analyser" },
        { src: "/gallery/lab-2.jpg", alt: "Digital X-ray of a dog's chest" },
        { src: "/gallery/lab-3.jpg", alt: "Ultrasound scan in progress" },
        {
          src: "/gallery/lab-4.jpg",
          alt: "Vet explaining results to pet owner",
        },
      ]}
      faqs={[
        {
          q: "Why should my pet have blood work when healthy?",
          a: "Wellness panels detect kidney, liver, thyroid, and blood issues early, especially important for senior pets or before surgery.",
        },
        {
          q: "Does blood collection hurt?",
          a: "It’s a quick prick, similar to humans. Most pets tolerate it well, and we can use numbing cream for anxious animals.",
        },
        {
          q: "How fast are results?",
          a: "In-house tests are ready in 15–30 minutes. Reference lab tests take 1–3 business days.",
        },
        {
          q: "Can I get results emailed?",
          a: "Yes, we review them in person and can send a copy via email or WhatsApp for your records.",
        },
        {
          q: "Does my pet need to fast?",
          a: "For most chemistry tests, fasting 8–12 hours is recommended. Water is allowed. Instructions are provided when booking.",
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
