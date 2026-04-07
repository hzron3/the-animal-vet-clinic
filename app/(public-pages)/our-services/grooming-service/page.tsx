"use client";
import ServicePageLayout from "../ServicePageLayout";
import {
  FaHeart,
  FaShieldAlt,
  FaTooth,
  FaShower,
  FaCut,
  FaSearch,
  FaDog,
  FaCat,
  FaAllergies,
  FaSmile,
} from "react-icons/fa";
import { MdSpa, MdPets } from "react-icons/md";

export default function GroomingPage() {
  return (
    <ServicePageLayout
      badge="Grooming"
      badgeIcon={MdSpa}
      title="Pet Grooming"
      tagline="Clean coat, happy pet, happier home."
      heroImage="/gallery/pet-grooming.jpg"
      heroImageAlt="Dog being groomed at The Animal Doctor"
      intro={[
        "Grooming is essential for your pet's health and wellbeing. Regular baths, brushing, and coat care prevent skin irritations and infections. Long or matted fur can hide fleas, ticks, or wounds. Overgrown nails can affect posture and comfort. Clean ears reduce the risk of bacterial and yeast infections.",
        "Our skilled grooming team cares for dogs and cats of all sizes and temperaments. We handle small and fidgety pets as gently as large breeds who have never experienced grooming. Each session is conducted in a calm environment, using patient techniques to keep your pet relaxed.",
        "Every grooming appointment includes a health check by the groomer. We look for skin irritations, lumps, ear problems, dental issues, and any unusual changes. Concerns are immediately flagged to our veterinary team, giving your pet preventive care alongside grooming.",
        "We use only veterinary-approved shampoos and conditioners. Options include sensitive skin formulations, medicated washes for fungal or bacterial conditions, and hypoallergenic products for pets with known allergies. Our goal is clean, healthy, and comfortable pets without irritation.",
      ]}
      highlights={[
        {
          icon: FaShower,
          title: "Bath and blow-dry",
          description:
            "Warm water with veterinary-grade shampoo, thorough rinse, and professional drying suited to your pet's coat type.",
        },
        {
          icon: FaCut,
          title: "Breed-specific styling",
          description:
            "We provide trims and styling appropriate to the breed or your preference, keeping your pet comfortable and looking their best.",
        },
        {
          icon: FaSearch,
          title: "Health check during grooming",
          description:
            "Our groomers inspect your pet for lumps, parasites, skin conditions, ear issues, and dental problems and report any findings to our veterinary team.",
        },
        {
          icon: FaAllergies,
          title: "Specialised and medicated washes",
          description:
            "Hypoallergenic, anti-fungal, and anti-bacterial shampoos keep your pet's skin healthy and soothe irritation where needed.",
        },
        {
          icon: MdPets,
          title: "Gentle and calm handling",
          description:
            "We use patient techniques and a relaxed environment to ensure pets feel safe and stress-free during grooming.",
        },
        {
          icon: FaSmile,
          title: "Nail, ear, and gland care",
          description:
            "Full groom packages include nail clipping and filing, ear cleaning and inspection, and anal gland expression for overall comfort.",
        },
      ]}
      includes={[
        "Warm bath using appropriate shampoo",
        "Professional blow-dry and brushing",
        "Coat trimming and styling according to breed or preference",
        "Nail clipping and filing",
        "Ear cleaning and inspection",
        "Anal gland expression",
        "Dental check and breath freshening",
        "Skin and coat health assessment",
        "Parasite check for fleas and ticks",
        "Finishing touches with optional accessories",
      ]}
      process={[
        {
          step: 1,
          title: "Arrival and consultation",
          description:
            "Bring your pet for check-in. We discuss coat condition, grooming style preferences, and any concerns about skin or health.",
        },
        {
          step: 2,
          title: "Bath and treatment",
          description:
            "Your pet receives a warm bath with a shampoo suited for their skin and coat type, followed by thorough rinsing and conditioning if necessary.",
        },
        {
          step: 3,
          title: "Trimming and styling",
          description:
            "Coat is trimmed or styled, nails clipped, ears cleaned, glands expressed, and the coat brushed to perfection.",
        },
        {
          step: 4,
          title: "Health report and pick-up",
          description:
            "We contact you when your pet is ready and provide a report on any health concerns observed during grooming.",
        },
      ]}
      pricingNote="Bath and brush from KSh 1,500 for small dogs and cats. Full grooming from KSh 2,500. Large breeds from KSh 4,000. Medicated baths are priced separately based on the product used."
      gallery={[
        { src: "/gallery/pet-grooming-1.jpg", alt: "Dog getting a bath" },
        {
          src: "/gallery/pet-grooming-2.jpg",
          alt: "Cat being gently blow-dried",
        },
        {
          src: "/gallery/pet-grooming-3.jpg",
          alt: "Nail clipping on a calm poodle",
        },
        {
          src: "/gallery/pet-grooming-4.jpg",
          alt: "Freshly groomed Shih Tzu with bow",
        },
      ]}
      faqs={[
        {
          q: "How often should I groom my pet?",
          a: "Dogs benefit from grooming every four to eight weeks depending on breed and coat type. Cats usually need grooming every eight to twelve weeks. Long coats and double-coated breeds require more frequent care.",
        },
        {
          q: "My dog dislikes baths. Can you groom them?",
          a: "Yes. Our team uses gentle handling, patience, and calm techniques to make the experience less stressful. Pets often become more relaxed after a few sessions.",
        },
        {
          q: "Do you groom cats?",
          a: "We groom cats of all breeds using techniques suited to feline behaviour. Sessions range from bath and brushing to specialized trims.",
        },
        {
          q: "Do you use flea and tick shampoo?",
          a: "We offer medicated shampoos for active infestations. For prevention, we recommend topical or oral treatments. Our team coordinates with your vet for the best approach.",
        },
        {
          q: "How long does grooming take?",
          a: "A full grooming session takes approximately two to three hours. A simple bath and brush usually takes one to one and a half hours. Pets with matted or thick coats may require more time.",
        },
      ]}
      related={[
        {
          name: "Wellness Exams",
          href: "/our-services/wellness-service",
          description: "Combine grooming with a health check",
          icon: FaHeart,
        },
        {
          name: "Vaccinations and Deworming",
          href: "/our-services/vaccinations-service",
          description: "Protect your pet against parasites",
          icon: FaShieldAlt,
        },
        {
          name: "Dental Care",
          href: "/our-services/dental-service",
          description: "Maintain oral health alongside grooming",
          icon: FaTooth,
        },
      ]}
    />
  );
}
