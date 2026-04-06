"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaPaw,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaHeart,
  FaShieldAlt,
  FaCut,
  FaTooth,
  FaFlask,
  FaTruck,
  FaCamera,
  FaUsers,
  FaBuilding,
  FaCalendarAlt,
  FaImages,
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

/* ─── Photo type ─── */
interface Photo {
  src: string;
  alt: string;
  caption: string;
}

/* ─── Album type ─── */
interface Album {
  key: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  cover: string;
  photos: Photo[];
}

/* ─── Albums data ─── */
const ALBUMS: Album[] = [
  {
    key: "wellness",
    title: "Wellness Exams",
    description:
      "Routine check-ups, weight monitoring, and preventive care visits.",
    icon: FaHeart,
    cover: "/gallery/wellness-checkup.jpg",
    photos: [
      {
        src: "/gallery/wellness-checkup.jpg",
        alt: "Vet examining a golden retriever",
        caption:
          "Dr. Joseph performing a nose-to-tail wellness exam on a two-year-old golden retriever.",
      },
      {
        src: "/gallery/puppy-weighin.jpg",
        alt: "Puppy on the weighing scale",
        caption:
          "First weigh-in for an 8-week-old German Shepherd puppy — tracking growth milestones from day one.",
      },
      {
        src: "/gallery/cat-exam.jpg",
        alt: "Cat being gently examined",
        caption:
          "Dr. Amina checking heart and lung sounds on a Persian cat using low-stress handling techniques.",
      },
      {
        src: "/gallery/wellness-discussion.jpg",
        alt: "Vet discussing results with pet owner",
        caption:
          "Every wellness visit ends with a clear plan — diet advice, vaccination schedule, and next appointment.",
      },
      {
        src: "/gallery/senior-dog-exam.jpg",
        alt: "Senior dog wellness check",
        caption:
          "Twice-yearly exams for senior pets catch age-related changes before they become serious.",
      },
    ],
  },
  {
    key: "vaccinations",
    title: "Vaccinations & Deworming",
    description:
      "Puppy and kitten starter series, boosters, and parasite prevention.",
    icon: FaShieldAlt,
    cover: "/gallery/puppy-vaccine.jpg",
    photos: [
      {
        src: "/gallery/puppy-vaccine.jpg",
        alt: "Puppy receiving first vaccination",
        caption:
          "First DHPP vaccine for a 9-week-old mixed-breed puppy — the start of lifelong protection.",
      },
      {
        src: "/gallery/kitten-vaccine.jpg",
        alt: "Kitten vaccination",
        caption:
          "A 10-week-old tabby kitten receiving her core FVRCP vaccination. Quick, gentle, done.",
      },
      {
        src: "/gallery/vaccine-card.jpg",
        alt: "Vaccination record card",
        caption:
          "Every pet gets a vaccination card with a personalised schedule and SMS reminders for every booster.",
      },
      {
        src: "/gallery/rabies-cert.jpg",
        alt: "Rabies vaccination certificate",
        caption:
          "Official rabies certification for county licensing, boarding, and international travel requirements.",
      },
    ],
  },
  {
    key: "surgery",
    title: "Spay, Neuter & Surgery",
    description:
      "Sterilisation, soft-tissue procedures, and our surgical suite.",
    icon: FaCut,
    cover: "/gallery/surgery-suite.jpg",
    photos: [
      {
        src: "/gallery/surgery-suite.jpg",
        alt: "Sterile surgical suite",
        caption:
          "Our surgical suite with heated table, pulse oximeter, capnograph, and ECG — full monitoring for every patient.",
      },
      {
        src: "/gallery/surgery-monitoring.jpg",
        alt: "Anaesthetic monitoring screen",
        caption:
          "Real-time vital signs during a spay procedure — heart rate, oxygen, CO₂, and temperature tracked every minute.",
      },
      {
        src: "/gallery/recovery-ward.jpg",
        alt: "Post-surgery recovery ward",
        caption:
          "Our warm, quiet recovery ward where patients wake up under the watch of a trained veterinary nurse.",
      },
      {
        src: "/gallery/spay-discharge.jpg",
        alt: "Dog going home after spay",
        caption:
          "Happy and comfortable just 4 hours after spay surgery — ready to go home with a clear recovery plan.",
      },
      {
        src: "/gallery/surgery-prep.jpg",
        alt: "Surgical preparation",
        caption:
          "Sterile prep before a mass removal. Every instrument accounted for, every protocol followed.",
      },
    ],
  },
  {
    key: "dental",
    title: "Dental Care",
    description:
      "Scaling, polishing, X-rays, extractions, and oral health assessments.",
    icon: FaTooth,
    cover: "/gallery/dental-scaling.jpg",
    photos: [
      {
        src: "/gallery/dental-scaling.jpg",
        alt: "Ultrasonic dental scaling",
        caption:
          "Ultrasonic scaling removing years of tartar build-up. The before and after is always dramatic.",
      },
      {
        src: "/gallery/dental-xray.jpg",
        alt: "Dental X-ray showing root abscess",
        caption:
          "A dental X-ray revealing a root abscess invisible to the naked eye — this is why we X-ray every dental patient.",
      },
      {
        src: "/gallery/clean-teeth.jpg",
        alt: "Clean teeth after dental procedure",
        caption:
          "Sparkling results after a full dental cleaning. This dog hadn't had a dental in 5 years.",
      },
      {
        src: "/gallery/dental-before-after.jpg",
        alt: "Before and after dental cleaning",
        caption:
          "Before and after — heavy calculus removed, gums already healing. The pet can eat comfortably again.",
      },
    ],
  },
  {
    key: "diagnostics",
    title: "Lab & Diagnostics",
    description:
      "In-house blood work, digital X-ray, ultrasound, and rapid testing.",
    icon: FaFlask,
    cover: "/gallery/lab-analyser.jpg",
    photos: [
      {
        src: "/gallery/lab-analyser.jpg",
        alt: "In-house haematology analyser",
        caption:
          "Our in-house analyser delivers CBC and chemistry results in under 15 minutes — no waiting days for answers.",
      },
      {
        src: "/gallery/xray-dog.jpg",
        alt: "Digital X-ray of a dog's chest",
        caption:
          "A digital chest X-ray helping diagnose a heart condition. Image quality comparable to human hospital radiography.",
      },
      {
        src: "/gallery/ultrasound-scan.jpg",
        alt: "Abdominal ultrasound in progress",
        caption:
          "Abdominal ultrasound confirming a pregnancy in a Labrador — 7 healthy puppies on the way.",
      },
      {
        src: "/gallery/microscopy.jpg",
        alt: "Microscope analysis of blood smear",
        caption:
          "Examining a blood smear under the microscope — hands-on diagnostics complement our automated analysers.",
      },
    ],
  },
  {
    key: "grooming",
    title: "Pet Grooming",
    description:
      "Bathing, breed trims, nail clipping, ear cleaning, and coat care.",
    icon: MdSpa,
    cover: "/gallery/dog-bath.jpg",
    photos: [
      {
        src: "/gallery/dog-bath.jpg",
        alt: "Dog being bathed",
        caption:
          "Bath time for a Boerboel — warm water, vet-grade shampoo, and a lot of patience with this 45 kg gentle giant.",
      },
      {
        src: "/gallery/poodle-trim.jpg",
        alt: "Poodle getting a breed trim",
        caption:
          "A classic Poodle trim in progress. Our groomer knows breed standards and pet-friendly adaptations.",
      },
      {
        src: "/gallery/cat-groom.jpg",
        alt: "Cat being blow-dried",
        caption:
          "A Persian cat after a full groom — mat-free, clean, and surprisingly relaxed about the whole experience.",
      },
      {
        src: "/gallery/nail-clip.jpg",
        alt: "Nail clipping on a calm dog",
        caption:
          "Nail clipping is part of every full groom. Overgrown nails affect posture and joint health over time.",
      },
      {
        src: "/gallery/groomed-shih-tzu.jpg",
        alt: "Freshly groomed Shih Tzu",
        caption:
          "Teddy bear cut on a Shih Tzu — fresh, fluffy, and ready to strut. Bandana included, obviously.",
      },
    ],
  },
  {
    key: "emergency",
    title: "Emergency & Critical Care",
    description:
      "24/7 triage, stabilisation, IV therapy, and emergency surgery.",
    icon: MdEmergency,
    cover: "/gallery/emergency-iv.jpg",
    photos: [
      {
        src: "/gallery/emergency-iv.jpg",
        alt: "Emergency IV fluid therapy",
        caption:
          "IV fluid resuscitation on a dehydrated puppy brought in at 2 AM. Our emergency team never sleeps.",
      },
      {
        src: "/gallery/emergency-stabilise.jpg",
        alt: "Stabilising a trauma patient",
        caption:
          "Rapid triage and stabilisation after a road traffic accident. Pain relief and IV access are always first.",
      },
      {
        src: "/gallery/emergency-oxygen.jpg",
        alt: "Oxygen therapy for a cat",
        caption:
          "Oxygen supplementation for a cat in respiratory distress. Calm, focused care when it matters most.",
      },
    ],
  },
  {
    key: "housecalls",
    title: "Farm & House Calls",
    description:
      "Mobile vet care for pets at home and livestock visits across Central Kenya.",
    icon: FaTruck,
    cover: "/gallery/farm-cattle.jpg",
    photos: [
      {
        src: "/gallery/farm-cattle.jpg",
        alt: "Vet examining cattle on a Kiambu farm",
        caption:
          "Herd health assessment on a dairy farm in Kiambu County — body condition, udder health, and parasite load.",
      },
      {
        src: "/gallery/farm-pregnancy.jpg",
        alt: "Portable ultrasound pregnancy check",
        caption:
          "Confirming pregnancy in a Friesian cow using our portable ultrasound — results right there in the field.",
      },
      {
        src: "/gallery/home-visit-senior.jpg",
        alt: "Home visit for a senior dog",
        caption:
          "A gentle wellness exam at home for a 13-year-old Labrador who finds car rides stressful.",
      },
      {
        src: "/gallery/poultry-vacc.jpg",
        alt: "Poultry vaccination drive",
        caption:
          "Mass vaccination for a smallholder poultry flock in Machakos — Newcastle disease protection at farm-gate prices.",
      },
      {
        src: "/gallery/mobile-unit.jpg",
        alt: "The Animal Doctor mobile unit",
        caption:
          "Our mobile vet unit — fully stocked with medications, portable diagnostics, vaccines, and surgical kits.",
      },
    ],
  },
  {
    key: "clinic",
    title: "Our Clinic",
    description:
      "A tour of our Westlands facility — reception, exam rooms, lab, and pharmacy.",
    icon: FaBuilding,
    cover: "/gallery/clinic-exterior.jpg",
    photos: [
      {
        src: "/gallery/clinic-exterior.jpg",
        alt: "The Animal Doctor clinic entrance",
        caption:
          "Our Westlands clinic — designed to feel welcoming from the moment you walk through the door.",
      },
      {
        src: "/gallery/reception.jpg",
        alt: "Bright reception area",
        caption:
          "The reception area with separate dog and cat waiting zones to keep everyone calm.",
      },
      {
        src: "/gallery/exam-room.jpg",
        alt: "Modern examination room",
        caption:
          "One of three examination rooms — height-adjustable table, digital scale, and good natural light.",
      },
      {
        src: "/gallery/pharmacy.jpg",
        alt: "In-clinic pharmacy",
        caption:
          "Our in-house pharmacy stocks over 200 veterinary medications. No separate pharmacy trip needed.",
      },
    ],
  },
  {
    key: "team",
    title: "Our Team",
    description:
      "The people behind the care — vets, nurses, groomers, and support staff.",
    icon: FaUsers,
    cover: "/gallery/team-photo.jpg",
    photos: [
      {
        src: "/gallery/team-photo.jpg",
        alt: "The full Animal Doctor team",
        caption:
          "The full team outside our Westlands clinic — 15 people united by a love of animals.",
      },
      {
        src: "/gallery/team-training.jpg",
        alt: "Team CPE training session",
        caption:
          "Monthly case discussion and skills workshop — continuous learning is non-negotiable here.",
      },
      {
        src: "/gallery/dr-sarah.jpg",
        alt: "Dr. Sarah Kamau with a patient",
        caption:
          "Dr. Sarah with a long-time patient. Relationships built over years of trust.",
      },
      {
        src: "/gallery/team-celebrate.jpg",
        alt: "Team celebration",
        caption:
          "Celebrating 10,000 patients treated — a milestone that belongs to the whole team.",
      },
    ],
  },
  {
    key: "community",
    title: "Community",
    description: "Free vaccination drives, school visits, and adoption events.",
    icon: MdPets,
    cover: "/gallery/community-vacc-drive.jpg",
    photos: [
      {
        src: "/gallery/community-vacc-drive.jpg",
        alt: "Free vaccination drive in Kibera",
        caption:
          "Our quarterly free rabies vaccination drive in Kibera — over 200 dogs vaccinated in a single Saturday.",
      },
      {
        src: "/gallery/school-visit.jpg",
        alt: "School visit teaching pet care",
        caption:
          "Teaching responsible pet ownership at a primary school in Lavington. The kids always have the best questions.",
      },
      {
        src: "/gallery/adoption-day.jpg",
        alt: "Pet adoption event",
        caption:
          "Adoption day at the clinic — 12 rescued dogs and cats found new homes. We partner with local shelters monthly.",
      },
      {
        src: "/gallery/community-deworming.jpg",
        alt: "Free deworming outreach",
        caption:
          "Community deworming event in Mathare — free treatment and parasite education for pet owners.",
      },
    ],
  },
];

/* ─── Album modal ─── */

function AlbumModal({ album, onClose }: { album: Album; onClose: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const photo = album.photos[activeIndex];

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + album.photos.length) % album.photos.length);
  }, [album.photos.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % album.photos.length);
  }, [album.photos.length]);

  /* Keyboard */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  /* Lock scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const Icon = album.icon;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/95" onClick={onClose} />

      {/* ── Top bar ── */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ backgroundColor: C.greenDark, color: C.beigeLt }}
          >
            <Icon className="h-3.5 w-3.5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-white">{album.title}</h2>
            <p className="text-xs text-white/50">
              {activeIndex + 1} of {album.photos.length} photos
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <FaTimes className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* ── Main image area ── */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-16">
        {/* Prev */}
        <button
          onClick={prev}
          className="absolute left-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-4"
        >
          <FaChevronLeft className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="relative max-h-full max-w-full">
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={1200}
            height={800}
            className="max-h-[60vh] w-auto rounded-lg object-contain sm:max-h-[65vh]"
            priority
          />
        </div>

        {/* Next */}
        <button
          onClick={next}
          className="absolute right-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-4"
        >
          <FaChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* ── Caption ── */}
      <div className="relative z-10 shrink-0 border-t border-white/10 px-6 py-4 sm:px-16">
        <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-white/80">
          {photo.caption}
        </p>
      </div>

      {/* ── Thumbnail strip ── */}
      <div className="relative z-10 shrink-0 border-t border-white/10 px-4 py-3">
        <div className="no-scrollbar mx-auto flex max-w-3xl gap-2 overflow-x-auto">
          {album.photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setActiveIndex(i)}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-all duration-200 ${
                i === activeIndex
                  ? "ring-2 ring-offset-2 ring-offset-black"
                  : "opacity-50 hover:opacity-80"
              }`}
              style={
                i === activeIndex
                  ? ({ "--tw-ring-color": C.beige } as React.CSSProperties)
                  : undefined
              }
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Album card ─── */

function AlbumCard({ album, onClick }: { album: Album; onClick: () => void }) {
  const Icon = album.icon;

  return (
    <button
      onClick={onClick}
      className="group relative w-full overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition-all duration-300 hover:shadow-xl"
    >
      {/* Cover image — show 4-photo grid if enough photos, else single cover */}
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ backgroundColor: C.cream }}
      >
        {album.photos.length >= 4 ? (
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-0.5">
            {album.photos.slice(0, 4).map((p, i) => (
              <div key={p.src} className="relative overflow-hidden">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        ) : (
          <Image
            src={album.cover}
            alt={album.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Photo count badge */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          <FaImages className="h-3 w-3" />
          {album.photos.length} photos
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 group-hover:text-white"
            style={{ backgroundColor: C.cream, color: C.green }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = C.green;
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = C.cream;
              e.currentTarget.style.color = C.green;
            }}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-base font-bold" style={{ color: C.navy }}>
              {album.title}
            </h3>
            <p className="mt-0.5 text-xs text-gray-500">{album.description}</p>
          </div>
        </div>

        {/* Preview thumbnails */}
        <div className="mt-4 flex items-center gap-1.5">
          {album.photos.slice(0, 5).map((p, i) => (
            <div
              key={p.src}
              className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md"
              style={{ backgroundColor: C.cream }}
            >
              <Image
                src={p.src}
                alt=""
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
          ))}
          {album.photos.length > 5 && (
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold"
              style={{ backgroundColor: C.cream, color: C.greenDark }}
            >
              +{album.photos.length - 5}
            </span>
          )}
          <span
            className="ml-auto text-xs font-semibold transition-all duration-200 group-hover:translate-x-0.5"
            style={{ color: C.green }}
          >
            View album →
          </span>
        </div>
      </div>
    </button>
  );
}

/* ─── Page ─── */

export default function GalleryPage() {
  const [openAlbum, setOpenAlbum] = useState<Album | null>(null);

  const totalPhotos = ALBUMS.reduce((sum, a) => sum + a.photos.length, 0);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-6 pt-20 pb-16 lg:px-8 lg:pt-28 lg:pb-20">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(170deg, ${C.cream} 0%, white 50%)`,
          }}
        />
        <div
          className="pointer-events-none absolute -top-32 -right-48 -z-10 h-80 w-[36rem] rotate-[-12deg] rounded-full blur-[100px]"
          style={{
            background: `linear-gradient(135deg, ${C.beigeLt} 30%, ${C.green}40 100%)`,
            opacity: 0.5,
          }}
        />

        <div className="mx-auto max-w-7xl">
          <nav className="mb-8 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-gray-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: C.green }}>Gallery</span>
          </nav>

          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
              style={{ backgroundColor: C.cream, color: C.greenDark }}
            >
              <FaCamera className="h-3.5 w-3.5" style={{ color: C.green }} />
              Gallery
            </div>
            <h1
              className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl"
              style={{ color: C.navy }}
            >
              A look inside our world.
            </h1>
            <p className="mt-4 text-lg text-gray-500">
              Browse our photo albums — from the clinic and surgical suite to
              farm visits and community outreach. Click any album to explore.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            <div>
              <p
                className="text-2xl font-bold tracking-tight"
                style={{ color: C.greenDark }}
              >
                {totalPhotos}+
              </p>
              <p className="text-sm text-gray-500">Photos</p>
            </div>
            <div>
              <p
                className="text-2xl font-bold tracking-tight"
                style={{ color: C.greenDark }}
              >
                {ALBUMS.length}
              </p>
              <p className="text-sm text-gray-500">Albums</p>
            </div>
            <div>
              <p
                className="text-2xl font-bold tracking-tight"
                style={{ color: C.greenDark }}
              >
                8+
              </p>
              <p className="text-sm text-gray-500">Years documented</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Albums grid ── */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ALBUMS.map((album) => (
              <AlbumCard
                key={album.key}
                album={album}
                onClick={() => setOpenAlbum(album)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section
        className="px-6 py-16 lg:px-8"
        style={{ backgroundColor: C.cream }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: C.navy }}
          >
            Want your pet in our next album?
          </h2>
          <p className="mt-3 text-gray-500">
            Book an appointment and experience the care first-hand — your pet
            might be our next star.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: C.green }}
            >
              <FaCalendarAlt className="h-3.5 w-3.5" />
              Book an appointment
            </Link>
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors hover:bg-white"
              style={{ borderColor: C.green, color: C.green }}
            >
              Explore our services
            </Link>
          </div>
        </div>
      </section>

      {/* ── Album modal ── */}
      {openAlbum && (
        <AlbumModal album={openAlbum} onClose={() => setOpenAlbum(null)} />
      )}

      {/* ── Scrollbar hide ── */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
}
