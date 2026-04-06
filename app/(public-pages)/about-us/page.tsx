import Image from "next/image";
import Link from "next/link";
import {
  FaHeart,
  FaShieldAlt,
  FaCut,
  FaFlask,
  FaHome,
  FaPaw,
  FaHandHoldingHeart,
  FaStethoscope,
  FaClock,
  FaMedkit,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdSpa, MdPets } from "react-icons/md";

/* ─── Brand palette (from clinic colour swatches) ─── */
const C = {
  green: "#5C6A47", // laurel green — primary
  greenDark: "#404931", // deep olive
  greenDeep: "#303725", // darkest green
  beige: "#D2B48C", // adobe beige — warm accent
  beigeLt: "#E8D5B7", // lighter beige
  cream: "#F5EDE0", // very light warm bg
  navy: "#1E2A1E", // near-black green for headlines
};

/* ─── Data ─── */

const STATS = [
  { label: "Pets treated", value: "12K+" },
  { label: "Years of service", value: "8+" },
  { label: "Veterinary staff", value: "15" },
  { label: "Farm visits / month", value: "120+" },
];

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
  {
    name: "Dr. Kevin Mwangi",
    role: "Large Animal & Farm Vet",
    img: "/profile-placeholder.avif",
  },
  {
    name: "Lucy Njeri",
    role: "Veterinary Nurse",
    img: "/profile-placeholder.avif",
  },
  {
    name: "Peter Odhiambo",
    role: "Lab & Diagnostics Lead",
    img: "/profile-placeholder.avif",
  },
  {
    name: "Grace Wanjiku",
    role: "Front Desk & Client Relations",
    img: "/profile-placeholder.avif",
  },
  {
    name: "Brian Kiprop",
    role: "Grooming Specialist",
    img: "/profile-placeholder.avif",
  },
  {
    name: "Fatuma Hassan",
    role: "Livestock Outreach Coordinator",
    img: "/profile-placeholder.avif",
  },
];

const VALUES = [
  {
    icon: FaHeart,
    title: "Compassion first",
    desc: "Every animal — whether a Nairobi apartment cat or a herd of dairy cattle in Kiambu — deserves gentle, stress-free care.",
  },
  {
    icon: FaShieldAlt,
    title: "Honest guidance",
    desc: "We explain every diagnosis, every option, and every cost before we proceed. No surprises, no upselling.",
  },
  {
    icon: FaClock,
    title: "Always available",
    desc: "Emergencies don't wait for business hours. Our on-call line is open 24/7 for critical cases.",
  },
  {
    icon: FaHandHoldingHeart,
    title: "Community rooted",
    desc: "We run free vaccination drives in Kibera, Mathare, and rural Kiambu because access to vet care shouldn't depend on your postcode.",
  },
  {
    icon: FaPaw,
    title: "Preventive mindset",
    desc: "Regular check-ups, timely vaccinations, and nutrition advice keep your animals healthy and your vet bills low.",
  },
  {
    icon: FaStethoscope,
    title: "Modern practice",
    desc: "In-house lab, digital X-ray, ultrasound, and a fully equipped surgical suite — right here in Nairobi.",
  },
];

const PHOTOS = [
  {
    src: "/gallery/clinic-exterior.jpg",
    alt: "The Animal Doctor clinic entrance",
  },
  { src: "/gallery/consultation.jpg", alt: "Vet consulting with pet owner" },
  { src: "/gallery/surgery-suite.jpg", alt: "Modern surgical suite" },
  { src: "/gallery/pet-care.jpg", alt: "Home visit in Kiambu County" },
];

/* ─── Avatar fallback ─── */

function AvatarFallback({
  alt,
  className = "",
}: {
  alt: string;
  className?: string;
}) {
  const initials = alt
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-full ${className}`}
      style={{
        background: `linear-gradient(135deg, ${C.beigeLt}, ${C.beige})`,
      }}
    >
      <span className="text-sm font-bold" style={{ color: C.greenDark }}>
        {initials}
      </span>
    </div>
  );
}

/* ─── Page ─── */

const AboutUs = () => {
  return (
    <main className="-mt-[69px]">
      {/* ── Background decorative blob ── */}
      <div className="relative mx-auto max-w-7xl overflow-x-hidden">
        <div
          className="absolute -top-44 -right-60 h-60 w-[36rem] rotate-[-10deg] transform-gpu rounded-full blur-3xl md:right-0"
          style={{
            background: `linear-gradient(115deg, ${C.beigeLt} 28%, ${C.green} 70%, ${C.greenDark} 100%)`,
            opacity: 0.45,
          }}
        />
      </div>

      {/*     
          SECTION 1 — HERO / INTRO */}

      <div id="story" className="scroll-mt-20 mt-16 px-6 pt-20 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-7xl">
          <h1
            className="text-4xl font-bold tracking-tighter text-pretty sm:text-6xl"
            style={{ color: C.navy }}
          >
            Trusted animal care, rooted in Nairobi.
          </h1>
          <p className="mt-6 max-w-3xl text-2xl font-medium text-gray-500">
            The Animal Doctor Vet Clinic has been keeping pets healthy, farmers
            productive, and animals safe across Nairobi and Central Kenya since
            2018.
          </p>

          <section className="mt-16 grid grid-cols-1 lg:grid-cols-2 lg:gap-12">
            {/* ── Our Story copy ── */}
            <div className="max-w-lg">
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: C.navy }}
              >
                Our story
              </h2>
              <p className="mt-6 text-sm/6 text-gray-600">
                The Animal Doctor started in a converted Westlands garage with
                one examination table, a borrowed microscope, and a conviction
                that Nairobi deserved a vet clinic that treats every animal —
                and every owner — with equal respect.
              </p>
              <p className="mt-8 text-sm/6 text-gray-600">
                Dr.&nbsp;Sarah Kamau had spent five years working at government
                veterinary stations across Kenya. She saw first-hand how
                difficult it was for pet owners and smallholder farmers alike to
                access reliable, affordable vet care. Clinics were under-
                equipped, referrals took weeks, and farm visits were almost
                non-existent.
              </p>
              <p className="mt-8 text-sm/6 text-gray-600">
                Today, our clinic in Nairobi's Westlands area serves thousands
                of clients — from apartment-dwelling dog parents to dairy
                farmers in Kiambu County. We've grown to a team of 15, invested
                in an in-house diagnostic lab, and operate a dedicated mobile
                unit for farm and livestock calls. The garage is long gone; the
                ethos is exactly the same.
              </p>
            </div>

            {/* ── Photo grid ── */}
            <div className="pt-20 lg:row-span-2 lg:-mr-16 xl:mr-auto">
              <div className="-mx-8 grid grid-cols-2 gap-4 sm:-mx-16 sm:grid-cols-4 lg:mx-0 lg:grid-cols-2 lg:gap-4 xl:gap-8">
                {PHOTOS.map((photo, i) => (
                  <div
                    key={`${photo.src}-${i}`}
                    className={`aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10 ${
                      i % 2 !== 0 ? "lg:-mt-32 -mt-8" : ""
                    }`}
                    style={{ backgroundColor: C.cream }}
                  >
                    {/* Replace src with real photos; fallback colour ensures layout holds */}
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={560}
                      height={560}
                      className="size-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ── Stats ── */}
            <div className="max-lg:mt-16 lg:col-span-1">
              <h2 className="font-mono text-xs/5 font-semibold uppercase tracking-widest text-gray-500">
                The numbers
              </h2>
              <hr className="mt-6 border-t border-gray-200" />
              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {STATS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col gap-y-2 border-b border-dotted border-gray-200 pb-4 ${
                      i >= STATS.length - 2
                        ? "max-sm:border-b max-sm:border-dotted max-sm:border-gray-200 max-sm:pb-4 sm:border-none sm:pb-0"
                        : ""
                    }`}
                  >
                    <dt className="text-sm/6 text-gray-600">{stat.label}</dt>
                    <dd
                      className="order-first text-5xl font-bold tracking-tight"
                      style={{ color: C.greenDark }}
                    >
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>
      </div>

      {/* SECTION 2 — VALUES */}

      <div className="mt-32 px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-7xl">
          <h2 className="font-mono text-xs/5 font-semibold uppercase tracking-widest text-gray-500">
            What we stand for
          </h2>
          <h3
            className="mt-2 text-4xl font-bold tracking-tighter text-pretty sm:text-6xl"
            style={{ color: C.navy }}
          >
            Care that starts with character.
          </h3>
          <p className="mt-6 max-w-3xl text-2xl font-medium text-gray-500">
            Our values aren't a poster on the wall. They show up in how we
            handle your pet, what we tell you about costs, and how we treat your
            time.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="group">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-200 group-hover:scale-105"
                  style={{ backgroundColor: C.cream, color: C.green }}
                >
                  <v.icon className="h-5 w-5" />
                </div>
                <h4
                  className="mt-4 text-base font-semibold"
                  style={{ color: C.navy }}
                >
                  {v.title}
                </h4>
                <p className="mt-2 text-sm/6 text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3 — MEET THE VETS */}

      <div id="team" className="scroll-mt-20 mt-32 px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-7xl">
          <h2 className="font-mono text-xs/5 font-semibold uppercase tracking-widest text-gray-500">
            Meet the vets
          </h2>
          <h3
            className="mt-2 text-4xl font-bold tracking-tighter text-pretty sm:text-6xl"
            style={{ color: C.navy }}
          >
            Your animals are in good hands.
          </h3>
          <p className="mt-6 max-w-3xl text-2xl font-medium text-gray-500">
            Every member of our team is qualified, passionate about animals, and
            committed to ongoing professional development.
          </p>

          {/* Founder spotlight + photo */}
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="max-w-lg">
              <p className="text-sm/6 text-gray-600">
                Dr.&nbsp;Sarah Kamau graduated from the University of Nairobi's
                Faculty of Veterinary Medicine in 2013. After rotations at the
                Kenya Veterinary Vaccines Production Institute and field
                postings in Nakuru and Nyandarua Counties, she returned to
                Nairobi determined to open a practice that bridged the gap
                between companion-animal medicine and livestock care.
              </p>
              <p className="mt-8 text-sm/6 text-gray-600">
                In 2018, she founded The Animal Doctor with a single goal: make
                quality veterinary care accessible to every pet owner and farmer
                who walks through the door — or needs a vet to come to the farm.
                Eight years later, the clinic has grown into one of Nairobi's
                most trusted practices, handling everything from puppy
                vaccinations to complex bovine surgeries.
              </p>
              <div className="mt-6">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center rounded-full border border-transparent px-5 py-2.5 text-base font-semibold text-white shadow-md transition hover:opacity-90"
                  style={{ backgroundColor: C.green }}
                >
                  Book an appointment
                </Link>
              </div>
            </div>

            <div className="max-lg:order-first max-lg:max-w-lg">
              <div
                className="aspect-[3/2] overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10"
                style={{ backgroundColor: C.cream }}
              >
                <Image
                  src="/gallery/founder-vet-clinic.jpg"
                  alt="Dr. Sarah Kamau — Founder"
                  width={560}
                  height={560}
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Team grid */}
          <h3 className="mt-24 font-mono text-xs/5 font-semibold uppercase tracking-widest text-gray-500">
            The team
          </h3>
          <hr className="mt-6 border-t border-gray-200" />
          <ul
            role="list"
            className="mx-auto mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {TEAM.map((member) => (
              <li key={member.name} className="flex items-center gap-4">
                {/* Swap AvatarFallback for <Image> when real photos arrive */}
                <AvatarFallback
                  alt={member.name}
                  className="size-12 shrink-0"
                />
                <div className="text-sm/6">
                  <h3 className="font-semibold" style={{ color: C.navy }}>
                    {member.name}
                  </h3>
                  <p className="text-gray-500">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* SECTION 4 — GALLERY PREVIEW */}

      <div id="gallery" className="scroll-mt-20 mt-32 px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-7xl">
          <h2 className="font-mono text-xs/5 font-semibold uppercase tracking-widest text-gray-500">
            Gallery
          </h2>
          <h3
            className="mt-2 text-4xl font-bold tracking-tighter text-pretty sm:text-6xl"
            style={{ color: C.navy }}
          >
            A look inside the clinic.
          </h3>
          <p className="mt-6 max-w-3xl text-2xl font-medium text-gray-500">
            From our modern Westlands facility to farm calls across Kiambu —
            here's where the work happens.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
            {[
              {
                src: "/gallery/appointment.jpg",
                alt: "Welcoming reception area",
              },
              {
                src: "/gallery/consultation.jpg",
                alt: "Examination room",
              },
              {
                src: "/gallery/lab.jpg",
                alt: "In-house diagnostics lab",
              },
              {
                src: "/gallery/mobile-unit.jpg",
                alt: "Mobile vet unit on a home visit",
              },
            ].map((photo, i) => (
              <div
                key={photo.src}
                className="group relative aspect-square overflow-hidden rounded-xl shadow-lg outline-1 -outline-offset-1 outline-black/10"
                style={{ backgroundColor: C.cream }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={400}
                  height={400}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Hover overlay with caption */}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="p-4 text-sm font-medium text-white">
                    {photo.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/our-gallery"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:bg-gray-50"
              style={{ borderColor: C.green, color: C.green }}
            >
              View full gallery
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5 — LOCATION & HOURS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div id="location" className="scroll-mt-20 mt-32 px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-7xl">
          <h2 className="font-mono text-xs/5 font-semibold uppercase tracking-widest text-gray-500">
            Find us
          </h2>
          <h3
            className="mt-2 text-4xl font-bold tracking-tighter text-pretty sm:text-6xl"
            style={{ color: C.navy }}
          >
            Visit the clinic or we'll come to you.
          </h3>

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Map placeholder */}
            <div
              className="aspect-[4/3] overflow-hidden rounded-2xl shadow-lg lg:aspect-auto lg:h-full"
              style={{ backgroundColor: C.cream }}
            >
              {/* Replace with an <iframe> Google Maps embed or a Next.js map component */}
              <div className="flex size-full items-center justify-center">
                <div className="text-center">
                  <FaMapMarkerAlt
                    className="mx-auto h-10 w-10"
                    style={{ color: C.green }}
                  />
                  <p
                    className="mt-3 text-sm font-semibold"
                    style={{ color: C.greenDark }}
                  >
                    Westlands, Nairobi
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Map embed goes here
                  </p>
                </div>
              </div>
            </div>

            {/* Hours & address card */}
            <div>
              <div
                className="rounded-2xl p-8"
                style={{ backgroundColor: C.cream }}
              >
                <h4 className="text-lg font-bold" style={{ color: C.navy }}>
                  The Animal Doctor Vet Clinic
                </h4>
                <address className="mt-3 text-sm/6 not-italic text-gray-600">
                  1st Floor, Unga House
                  <br />
                  Westlands Road, Nairobi
                  <br />
                  Kenya
                </address>

                <hr className="my-6 border-gray-200" />

                <h5 className="text-sm font-semibold" style={{ color: C.navy }}>
                  Opening hours
                </h5>
                <dl className="mt-3 space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <dt>Monday – Friday</dt>
                    <dd className="font-medium" style={{ color: C.greenDark }}>
                      8 : 00 AM – 6 : 00 PM
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Saturday</dt>
                    <dd className="font-medium" style={{ color: C.greenDark }}>
                      9 : 00 AM – 4 : 00 PM
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Sunday</dt>
                    <dd className="font-medium" style={{ color: C.greenDark }}>
                      Emergencies only
                    </dd>
                  </div>
                </dl>

                <hr className="my-6 border-gray-200" />

                <h5 className="text-sm font-semibold" style={{ color: C.navy }}>
                  Emergency line
                </h5>
                <p className="mt-2 text-sm text-gray-600">
                  24/7 for critical cases —{" "}
                  <Link
                    href="tel:+254700000000"
                    className="font-semibold underline"
                    style={{ color: C.green }}
                  >
                    +254 700 000 000
                  </Link>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                  style={{ backgroundColor: C.green }}
                >
                  Book an appointment
                </Link>
                <Link
                  href="https://wa.me/254700000000"
                  className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:bg-gray-50"
                  style={{ borderColor: C.green, color: C.green }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.638l4.63-1.218A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.239 0-4.308-.724-5.994-1.952l-.418-.312-2.774.73.744-2.717-.342-.544A9.935 9.935 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                  </svg>
                  WhatsApp us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 6 — CTA / TESTIMONIAL
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="my-32 px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_24rem]">
            {/* Text CTA */}
            <div>
              <h2 className="font-mono text-xs/5 font-semibold uppercase tracking-widest text-gray-500">
                Your pet deserves the best
              </h2>
              <h3
                className="mt-2 text-4xl font-bold tracking-tighter text-pretty sm:text-5xl"
                style={{ color: C.navy }}
              >
                Ready to give your animal the care it deserves?
              </h3>
              <p className="mt-6 max-w-xl text-lg text-gray-500">
                Whether it's a routine check-up, a vaccination, an emergency, or
                a farm call — we're here. Book online, call us, or just walk in.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold text-white shadow-md transition hover:opacity-90"
                  style={{ backgroundColor: C.green }}
                >
                  Book an appointment
                </Link>
                <Link
                  href="tel:+254700000000"
                  className="inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-base font-semibold transition hover:bg-gray-50"
                  style={{ borderColor: C.green, color: C.green }}
                >
                  <FaMedkit className="h-4 w-4" />
                  Emergency? Call now
                </Link>
              </div>
            </div>

            {/* Testimonial card */}
            <div className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-3xl sm:aspect-[5/4] lg:aspect-[3/4]">
              {/* Background image */}
              <Image
                src="/gallery/happy-client.jpg"
                alt="Happy pet owner at The Animal Doctor"
                fill
                className="object-cover"
              />
              {/* Dark gradient overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black from-10% to-75% ring-1 ring-inset ring-black/10 lg:from-25%"
              />
              <figure className="relative p-10">
                <blockquote>
                  <p className="text-xl/7 text-white">
                    &ldquo;I drove from Thika with a very sick German Shepherd
                    at 11&nbsp;pm. Dr.&nbsp;Joseph was already prepping surgery
                    by the time I arrived. My dog is alive because of this
                    team.&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 border-t border-white/20 pt-6">
                  <p className="text-sm/6 font-semibold text-white">
                    Michael Wainaina
                  </p>
                  <p className="text-sm/6 font-medium">
                    <span
                      className="bg-clip-text text-transparent"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${C.beigeLt} 28%, ${C.beige} 70%, ${C.green})`,
                      }}
                    >
                      Pet parent, Thika
                    </span>
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AboutUs;
