"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaHeart,
  FaShieldAlt,
  FaCut,
  FaTooth,
  FaFlask,
  FaTruck,
  FaPaw,
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaCheck,
  FaStar,
  FaQuoteLeft,
  FaArrowRight,
  FaStethoscope,
  FaUserMd,
  FaMicroscope,
  FaDog,
  FaMedkit,
} from "react-icons/fa";
import { MdSpa, MdEmergency, MdPets } from "react-icons/md";

/* ─── Brand palette ─── */
const C = {
  green: "#5C6A47",
  greenDark: "#404931",
  greenDeep: "#303725",
  beige: "#D2B48C",
  beigeLt: "#E8D5B7",
  cream: "#F5EDE0",
  navy: "#1E2A1E",
};

//  SECTION 1 — HERO CAROUSEL

const SLIDES = [
  {
    image: "/hero/hero-1.jpg",
    title: "Compassionate Care for Your Pets",
    subtitle:
      "At The Animal Doctor Vet Clinic, we provide trusted, gentle care for dogs, cats, and companion animals in Nairobi.",
    cta: "Book an Appointment",
    ctaHref: "/book-appointment",
  },
  {
    image: "/hero/hero-2.jpg",
    title: "Professional Veterinary Services You Can Trust",
    subtitle:
      "From routine checkups and vaccinations to diagnostics and treatment — your pet’s health is our priority.",
    cta: "View Our Services",
    ctaHref: "/services",
  },
  {
    image: "/hero/hero-3.jpg",
    title: "Dedicated to Healthy, Happy Pets",
    subtitle:
      "Our experienced team is here to support your pet at every stage of life with personalized, compassionate care.",
    cta: "Contact Our Clinic",
    ctaHref: "/contact-us",
  },
];

function HeroSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(
    () => setCurrent((i) => (i + 1) % SLIDES.length),
    [],
  );
  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + SLIDES.length) % SLIDES.length),
    [],
  );

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = SLIDES[current];

  return (
    <section className="relative h-[520px] overflow-hidden sm:h-[600px] lg:h-[650px]">
      {/* Slides */}
      {SLIDES.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            className="object-cover"
            priority={i === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">
        <div className="max-w-xl">
          <span
            className="inline-flex items-center gap-2 rounded-xl px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white"
            style={{ backgroundColor: C.green }}
          >
            <FaPaw className="h-3 w-3" />
            The Animal Doctor
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>
          <p className="mt-4 text-lg text-white/80">{slide.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
              style={{ backgroundColor: C.green }}
            >
              {slide.cta}
              <FaArrowRight className="h-3 w-3" />
            </Link>
            <Link
              href="https://wa.me/254700000000"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp Us
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 z-10 hidden sm:flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
      >
        <FaChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 z-10 hidden sm:flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
      >
        <FaChevronRight className="h-4 w-4" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-xl transition-all duration-300 ${i === current ? "w-8" : "w-2.5 bg-white/40"}`}
            style={i === current ? { backgroundColor: C.beige } : undefined}
          />
        ))}
      </div>
    </section>
  );
}

// SECTION 2 — FEATURED SERVICES (3 icon cards)

const FEATURED_SERVICES = [
  {
    icon: FaStethoscope,
    title: "Pet Care",
    description:
      "Comprehensive wellness exams, vaccinations, nutrition counselling, and preventive health plans tailored to your pet's life stage.",
    href: "/our-services/wellness-service",
  },
  {
    icon: FaMedkit,
    title: "Diagnostics & Treatment",
    description:
      "In-house blood work, digital X-ray, ultrasound, and same-day results so we can diagnose accurately and treat immediately.",
    href: "/our-services/diagnostics-service",
  },
  {
    icon: MdSpa,
    title: "Grooming",
    description:
      "Professional bathing, breed-specific trimming, nail clipping, ear cleaning, and a health check during every grooming session.",
    href: "/our-services/grooming-service",
  },
];

function FeaturedServicesSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: C.navy }}
          >
            Our Featured Services
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
            <FaPaw className="h-4 w-4" style={{ color: C.green }} />
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500">
            From routine check-ups to emergency surgery — everything your pet
            needs under one roof.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {FEATURED_SERVICES.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:shadow-xl"
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = C.green)
              }
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
            >
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white"
                style={{ backgroundColor: C.cream, color: C.green }}
                ref={(el) => {
                  if (!el) return;
                  const a = el.closest("a");
                  if (!a) return;
                  a.addEventListener("mouseenter", () => {
                    el.style.backgroundColor = C.green;
                    el.style.color = "white";
                  });
                  a.addEventListener("mouseleave", () => {
                    el.style.backgroundColor = C.cream;
                    el.style.color = C.green;
                  });
                }}
              >
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold" style={{ color: C.navy }}>
                {s.title}
              </h3>
              <p className="mt-3 text-sm/6 text-gray-500">{s.description}</p>
              <span
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2"
                style={{ color: C.green }}
              >
                Learn more <FaArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// SECTION 3 — ABOUT / INTRO (image + text + 3 photo cards)

function AboutPreviewSection() {
  return (
    <section
      className="px-6 py-20 lg:px-8"
      style={{ backgroundColor: C.cream + "30" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image side */}
          <div className="relative">
            <div
              className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl"
              style={{ backgroundColor: C.cream }}
            >
              <Image
                src="/gallery/clinic-exterior.jpg"
                alt="The Animal Doctor Clinic"
                width={700}
                height={525}
                className="size-full object-cover"
              />
            </div>
            {/* Floating experience badge */}
            <div
              className="absolute -bottom-5 -right-5 flex flex-col items-center justify-center rounded-2xl p-5 shadow-lg lg:-right-8"
              style={{ backgroundColor: C.green }}
            >
              <span className="text-3xl font-bold text-white">8+</span>
              <span className="text-xs font-semibold text-white/80">
                Years of Care
              </span>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: C.green }}
            >
              About Us
            </span>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: C.navy }}
            >
              Trusted Veterinary Care in South B, Nairobi
            </h2>
            <p className="mt-4 text-sm/6 text-gray-600">
              The Animal Doctor Vet Clinic was founded with a simple mission —
              to provide compassionate, high-quality care for pets in South B
              and across Nairobi. We are dedicated to treating every pet with
              kindness, respect, and professional excellence.
            </p>
            <p className="mt-4 text-sm/6 text-gray-600">
              Our qualified team offers a full range of veterinary services for
              dogs, cats, and companion animals — from routine checkups and
              vaccinations to diagnostics and surgical care. Every decision we
              make is guided by one principle: what’s best for your pet.
            </p>

            {/* Checkmarks */}
            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                "Qualified & licensed vets",
                "In-house diagnostics",
                "Pet vaccinations & wellness care",
                "Surgical & medical treatment",
                "Modern clinical equipment",
                "Gentle, low-stress handling",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-gray-600"
                >
                  <FaCheck
                    className="h-3 w-3 shrink-0"
                    style={{ color: C.green }}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/about-us"
              className="mt-8 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: C.green }}
            >
              Learn more about us
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* 3 photo cards below */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { src: "/gallery/consultation.jpg", label: "Expert Consultations" },
            { src: "/gallery/surgery-suite.jpg", label: "Modern Facilities" },
            { src: "/gallery/pet-care.jpg", label: "Pet Care" },
          ].map((photo) => (
            <div
              key={photo.label}
              className="group relative aspect-[16/10] overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={photo.src}
                alt={photo.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                {photo.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// SECTION 4 — WHY CHOOSE US (4 numbered cards)

const WHY_US = [
  {
    num: "01",
    title: "Pet Experts",
    desc: "Experienced, qualified vets who specialise in companion animal and livestock medicine.",
  },
  {
    num: "02",
    title: "Affordable Prices",
    desc: "Transparent pricing with no hidden fees. We discuss all costs before any procedure.",
  },
  {
    num: "03",
    title: "Full-Service Hospital",
    desc: "In-house lab, X-ray, ultrasound, surgical suite, pharmacy, and grooming — all on-site.",
  },
  {
    num: "04",
    title: "Our Priority is You",
    desc: "We listen, we explain, and we involve you in every decision about your pet's care.",
  },
];

function WhyChooseUsSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: C.navy }}
          >
            Why Choose Us
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
            <FaPaw className="h-4 w-4" style={{ color: C.green }} />
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item) => (
            <div key={item.num} className="text-center">
              <span
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-md"
                style={{ backgroundColor: C.green }}
              >
                {item.num}
              </span>
              <h3
                className="mt-5 text-base font-bold"
                style={{ color: C.navy }}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
            style={{ backgroundColor: C.green }}
          >
            Discover more
          </Link>
        </div>
      </div>
    </section>
  );
}

// SECTION 5 — STATS COUNTER (dark bar)

const STATS = [
  { value: "2,500+", label: "Happy Clients" },
  { value: "17,600+", label: "Animals Treated" },
  { value: "15,900+", label: "Vaccinations Given" },
  { value: "14,150+", label: "Surgeries Performed" },
];

function StatsSection() {
  return (
    <section
      className="relative overflow-hidden py-16"
      style={{ backgroundColor: C.greenDeep }}
    >
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        // style={{
        //   backgroundImage: "url('/paw-pattern.svg')",
        //   backgroundSize: "120px",
        // }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 sm:grid-cols-4 lg:px-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {stat.value}
            </p>
            <p
              className="mt-2 text-sm font-medium"
              style={{ color: C.beigeLt }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// SECTION 6 — SPECIAL SERVICES (6 around center image)

const SPECIAL_SERVICES = [
  {
    icon: FaHeart,
    title: "Wellness Exams",
    description:
      "Comprehensive check-ups, preventive care, and personalized health plans to keep your pets healthy at every stage of life.",
    href: "/our-services/wellness-service",
  },
  {
    icon: FaShieldAlt,
    title: "Vaccinations",
    description:
      "Essential vaccinations tailored to your pet’s lifestyle, protecting against common and preventable diseases.",
    href: "/our-services/vaccinations-service",
  },
  {
    icon: FaCut,
    title: "Surgical Care",
    description:
      "Safe, professional surgical procedures performed in our fully equipped clinic with careful monitoring and aftercare.",
    href: "/our-services/surgery-service",
  },
  {
    icon: FaTooth,
    title: "Dental Care",
    description:
      "Routine dental cleanings and treatments to maintain oral health, prevent disease, and keep your pet comfortable.",
    href: "/our-services/dental-service",
  },
  {
    icon: FaFlask,
    title: "Diagnostics",
    description:
      "In-house testing and modern diagnostic tools to quickly and accurately identify your pet’s health needs.",
    href: "/our-services/diagnostics-service",
  },
  {
    icon: FaTruck,
    title: "Pet Consultations",
    description:
      "In-clinic consultations and guidance for pet owners, offering expert advice on nutrition, behavior, and ongoing care.",
    href: "/our-services/consultation-service",
  },
];

function SpecialServicesSection() {
  return (
    <section
      className="px-6 py-20 lg:px-8"
      style={{ backgroundColor: C.cream + "30" }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading — matches style of other sections */}
        <div className="text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: C.navy }}
          >
            Special Services
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
            <FaPaw className="h-4 w-4" style={{ color: C.green }} />
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500">
            Comprehensive veterinary care covering every need — from prevention
            to advanced treatment.
          </p>
        </div>

        {/* 2×3 Grid — borrowed directly from the image layout */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SPECIAL_SERVICES.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group block rounded-3xl bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-start gap-5">
                {/* Icon — top-left positioning exactly like the image */}
                <div
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl transition-colors group-hover:bg-green-100"
                  style={{ backgroundColor: C.cream, color: C.green }}
                >
                  <service.icon className="h-6 w-6" />
                </div>

                <div className="flex-1 pt-0.5">
                  <h3
                    className="text-xl font-semibold leading-tight tracking-tight"
                    style={{ color: C.navy }}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {service.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
// SECTION 7 — TESTIMONIALS

const TESTIMONIALS = [
  {
    name: "Brian Otieno",
    location: "South B, Nairobi",
    text: "The team at The Animal Doctor Vet Clinic took amazing care of my dog during his treatment. They explained everything clearly and made sure he was comfortable throughout.",
    rating: 5,
  },
  {
    name: "Grace Wanjiku",
    location: "South C, Nairobi",
    text: "I bring my cat here for check-ups and vaccinations, and the service is always excellent. The staff are gentle, professional, and truly care about the animals.",
    rating: 5,
  },
  {
    name: "Kevin Mutiso",
    location: "Lang’ata, Nairobi",
    text: "Clean facility, friendly staff, and very knowledgeable vets. I felt confident leaving my pet in their hands. Highly recommend for anyone in Nairobi.",
    rating: 5,
  },
];

function TestimonialsSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Left - heading */}
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: C.green }}
            >
              Testimonials
            </span>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: C.navy }}
            >
              Clients That Trust Our Services
            </h2>
            <p className="mt-4 text-sm/6 text-gray-500">
              We measure our success by the health of our patients and the trust
              of their owners. Here's what our clients say.
            </p>
            <Link
              href="/about-us"
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: C.green }}
            >
              Read more stories
            </Link>
          </div>

          {/* Right - testimonial cards */}
          <div className="space-y-4">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <FaStar
                      key={i}
                      className="h-3.5 w-3.5"
                      style={{ color: C.beige }}
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm/6 text-gray-600 italic">
                  "{t.text}"
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold"
                    style={{ backgroundColor: C.cream, color: C.greenDark }}
                  >
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: C.navy }}
                    >
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// SECTION 8 — OUR TEAM (3 doctor cards)

const TEAM = [
  {
    name: "Dr. Sarah Kamau",
    role: "Founder & Lead Veterinarian",
    img: "/profile-placeholder.avif",
  },
  {
    name: "Dr. Joseph Otieno",
    role: "Senior Veterinary Surgeon",
    img: "/profile-placeholder.avif",
  },
  {
    name: "Dr. Amina Wako",
    role: "Small Animal Specialist",
    img: "/profile-placeholder.avif",
  },
];

//  SECTION 9 — REQUEST APPOINTMENT (form + image)

function AppointmentSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: C.navy }}
          >
            Request an Appointment
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
            <FaPaw className="h-4 w-4" style={{ color: C.green }} />
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-100 shadow-lg lg:grid-cols-2">
          {/* Image */}
          <div
            className="relative aspect-[4/3] lg:aspect-auto"
            style={{ backgroundColor: C.cream }}
          >
            <Image
              src="/gallery/appointment.jpg"
              alt="Book an appointment"
              fill
              className="object-cover"
            />
          </div>

          {/* Form */}
          <div className="p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name *"
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              />
              <input
                type="email"
                placeholder="Email Address *"
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              />
              <select
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-600 outline-none transition-all focus:ring-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              >
                <option>Select Service</option>
                <option>Wellness Exam</option>
                <option>Vaccination</option>
                <option>Surgery</option>
                <option>Dental Care</option>
                <option>Grooming</option>
                <option>Diagnostics</option>
                <option>Emergency</option>
                <option>House / Farm Call</option>
              </select>
              <input
                type="text"
                placeholder="Pet's Name"
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              />
              <input
                type="date"
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-600 outline-none transition-all focus:ring-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              />
              <textarea
                rows={3}
                placeholder="Additional notes…"
                className="resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2 sm:col-span-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              />
            </div>
            <button
              className="mt-5 w-full rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90 sm:w-auto"
              style={{ backgroundColor: C.green }}
            >
              Submit Request
            </button>
            <p className="mt-3 text-xs text-gray-400">
              We'll confirm your appointment within 2 hours during business
              hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

//SECTION 10 — RECENT NEWS / BLOG (3 cards)

const RECENT_POSTS = [
  {
    slug: "how-often-should-you-take-your-pet-for-a-checkup",
    title: "How Often Should You Take Your Pet for a Check-Up?",
    excerpt:
      "Annual exams aren't just a formality — they're the single best investment in your pet's health.",
    category: "Wellness",
    image: "/gallery/checkup-frequency.jpg",
    date: "Mar 28, 2026",
  },
  {
    slug: "what-to-feed-your-dog-a-nairobi-vets-honest-guide",
    title: "What to Feed Your Dog: A Nairobi Vet's Honest Guide",
    excerpt:
      "Dry kibble, wet food, raw diets, home-cooked meals — how do you choose? A practical guide.",
    category: "Nutrition",
    image: "/gallery/dog-nutrition.jpg",
    date: "Mar 21, 2026",
  },
  {
    slug: "5-signs-your-cat-is-in-pain",
    title: "5 Signs Your Cat Is in Pain (and Hiding It)",
    excerpt:
      "Cats are masters of disguise when it comes to pain. Learn the subtle signals.",
    category: "Wellness",
    image: "/gallery/cat-pain-signs.jpg",
    date: "Mar 14, 2026",
  },
];

function RecentNewsSection() {
  return (
    <section
      className="px-6 py-20 lg:px-8"
      style={{ backgroundColor: C.cream + "30" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: C.navy }}
          >
            Recent News
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
            <FaPaw className="h-4 w-4" style={{ color: C.green }} />
            <span className="h-px w-8" style={{ backgroundColor: C.beige }} />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500">
            Practical pet health guides and insights from our veterinary team.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {RECENT_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/our-blog/${post.slug}`}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
            >
              <div
                className="relative aspect-[16/10] overflow-hidden"
                style={{ backgroundColor: C.cream }}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute top-3 left-3 rounded-xl px-3 py-1 text-xs font-semibold text-white"
                  style={{ backgroundColor: C.green }}
                >
                  {post.category}
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-400">{post.date}</p>
                <h3
                  className="mt-2 text-base font-bold leading-snug line-clamp-2"
                  style={{ color: C.navy }}
                >
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                  {post.excerpt}
                </p>
                <span
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2"
                  style={{ color: C.green }}
                >
                  Read more <FaArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/our-blog"
            className="inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors hover:bg-white"
            style={{ borderColor: C.green, color: C.green }}
          >
            View all articles <FaArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// EXPORT — HOME PAGE

export {
  HeroSection,
  FeaturedServicesSection,
  AboutPreviewSection,
  WhyChooseUsSection,
  StatsSection,
  SpecialServicesSection,
  TestimonialsSection,
  AppointmentSection,
  RecentNewsSection,
};
