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
    cover: "/gallery/wellness-exams.jpg",
    photos: [
      {
        src: "/gallery/wellness-exams.jpg",
        alt: "Vet performing a wellness exam",
        caption:
          "A nose-to-tail wellness exam — the foundation of preventive care for every pet.",
      },
      {
        src: "/gallery/wellness-exams-1.jpg",
        alt: "Wellness check with attentive vet",
        caption:
          "Careful listening and observation during a routine check-up catches problems early.",
      },
      {
        src: "/gallery/wellness-exams-2.jpg",
        alt: "Vet and pet during examination",
        caption:
          "Every wellness visit ends with a clear plan — diet advice, vaccination schedule, and next appointment.",
      },
      {
        src: "/gallery/wellness-exams-3.jpg",
        alt: "Senior pet wellness check",
        caption:
          "Twice-yearly exams for senior pets catch age-related changes before they become serious.",
      },
      {
        src: "/gallery/checkup-frequency.jpg",
        alt: "Routine check-up in progress",
        caption:
          "Routine check-ups keep your pet's health baseline well documented year over year.",
      },
      {
        src: "/gallery/consultation.jpg",
        alt: "Vet discussing results with owner",
        caption:
          "We take time to explain every finding — so you leave informed and confident.",
      },
      {
        src: "/gallery/happy-pet.jpg",
        alt: "Happy pet after wellness exam",
        caption:
          "A relaxed, happy patient — low-stress handling is central to how we work.",
      },
    ],
  },
  {
    key: "vaccinations",
    title: "Vaccinations & Deworming",
    description:
      "Puppy and kitten starter series, boosters, and parasite prevention.",
    icon: FaShieldAlt,
    cover: "/gallery/vaccinations-deworming.jpg",
    photos: [
      {
        src: "/gallery/vaccinations-deworming.jpg",
        alt: "Vaccination in progress",
        caption:
          "First DHPP vaccine for a puppy — the start of lifelong protection.",
      },
      {
        src: "/gallery/vaccinations-deworming-1.jpg",
        alt: "Puppy receiving first vaccination",
        caption:
          "Quick, gentle, done — vaccinations at our clinic are a stress-free experience.",
      },
      {
        src: "/gallery/vaccinations-deworming-2.jpg",
        alt: "Kitten vaccination session",
        caption:
          "Core kitten vaccinations administered with calm, careful handling.",
      },
      {
        src: "/gallery/vaccinations-deworming-3.jpg",
        alt: "Deworming treatment",
        caption:
          "Deworming runs alongside every vaccination schedule — a complete parasite prevention programme.",
      },
      {
        src: "/gallery/vaccinations-deworming-4.jpg",
        alt: "Booster vaccination visit",
        caption:
          "Annual boosters keep immunity strong. We send SMS reminders so you never miss a dose.",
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
        src: "/gallery/surgery-1.jpg",
        alt: "Surgery in progress",
        caption:
          "Real-time vital signs tracked throughout every procedure — heart rate, oxygen, CO₂, and temperature.",
      },
      {
        src: "/gallery/surgery-2.jpg",
        alt: "Surgical team at work",
        caption:
          "Sterile technique and meticulous preparation underpin every operation we perform.",
      },
      {
        src: "/gallery/surgery-3.jpg",
        alt: "Post-surgery recovery",
        caption:
          "Our warm, quiet recovery ward where patients wake up under the watch of a trained veterinary nurse.",
      },
      {
        src: "/gallery/surgery-4.jpg",
        alt: "Patient ready for discharge after surgery",
        caption:
          "Happy and comfortable after surgery — discharged with a clear recovery plan and follow-up call.",
      },
    ],
  },
  {
    key: "dental",
    title: "Dental Care",
    description:
      "Scaling, polishing, X-rays, extractions, and oral health assessments.",
    icon: FaTooth,
    cover: "/gallery/dental-care-1.jpg",
    photos: [
      {
        src: "/gallery/dental-care-1.jpg",
        alt: "Ultrasonic dental scaling",
        caption:
          "Ultrasonic scaling removing years of tartar build-up. The before and after is always dramatic.",
      },
      {
        src: "/gallery/dental-care-2.jpg",
        alt: "Dental examination under anaesthesia",
        caption:
          "A thorough oral examination — charting every tooth before treatment begins.",
      },
      {
        src: "/gallery/dental-care-3.jpg",
        alt: "Dental cleaning in progress",
        caption:
          "Full dental cleaning and polish — healthy gums and fresh breath restored.",
      },
      {
        src: "/gallery/dental-care-4.jpg",
        alt: "Post-dental check",
        caption:
          "After a complete dental — gums already healing, pet eating comfortably again.",
      },
    ],
  },
  {
    key: "diagnostics",
    title: "Lab & Diagnostics",
    description:
      "In-house blood work, digital X-ray, ultrasound, and rapid testing.",
    icon: FaFlask,
    cover: "/gallery/lab.jpg",
    photos: [
      {
        src: "/gallery/lab.jpg",
        alt: "In-house diagnostics lab",
        caption:
          "Our in-house lab delivers CBC and chemistry results in under 15 minutes — no waiting days for answers.",
      },
      {
        src: "/gallery/lab-1.jpg",
        alt: "Lab analyser in use",
        caption:
          "Automated haematology and biochemistry analysers for rapid, accurate blood work.",
      },
      {
        src: "/gallery/lab-2.jpg",
        alt: "Sample processing",
        caption:
          "Every sample is processed with precision — reliable results drive the right treatment decisions.",
      },
      {
        src: "/gallery/lab-3.jpg",
        alt: "Microscopy analysis",
        caption:
          "Examining a blood smear under the microscope — hands-on diagnostics complement our automated analysers.",
      },
      {
        src: "/gallery/lab-4.jpg",
        alt: "Diagnostic equipment",
        caption:
          "Digital X-ray, ultrasound, and rapid in-house testing — comprehensive diagnostics under one roof.",
      },
    ],
  },
  {
    key: "grooming",
    title: "Pet Grooming",
    description:
      "Bathing, breed trims, nail clipping, ear cleaning, and coat care.",
    icon: MdSpa,
    cover: "/gallery/pet-grooming.jpg",
    photos: [
      {
        src: "/gallery/pet-grooming.jpg",
        alt: "Professional pet grooming",
        caption:
          "Warm water, vet-grade shampoo, and expert hands — grooming done right.",
      },
      {
        src: "/gallery/pet-grooming-1.jpg",
        alt: "Dog being groomed",
        caption:
          "Breed-specific trims carried out by our experienced grooming specialist.",
      },
      {
        src: "/gallery/pet-grooming-2.jpg",
        alt: "Grooming session in progress",
        caption:
          "Every groom includes a health check — we note any lumps, skin changes, or ear concerns.",
      },
      {
        src: "/gallery/pet-grooming-3.jpg",
        alt: "Coat brushing and styling",
        caption:
          "Mat-free, clean, and freshly styled — exactly how every groom should end.",
      },
      {
        src: "/gallery/pet-grooming-4.jpg",
        alt: "Freshly groomed pet",
        caption:
          "Nail clip, ear clean, full bath, and trim — the complete groom package.",
      },
    ],
  },
  {
    key: "emergency",
    title: "Emergency & Critical Care",
    description:
      "24/7 triage, stabilisation, IV therapy, and emergency surgery.",
    icon: MdEmergency,
    cover: "/gallery/critical-care.jpg",
    photos: [
      {
        src: "/gallery/critical-care.jpg",
        alt: "Emergency critical care",
        caption:
          "IV fluid resuscitation and rapid stabilisation — our emergency team is always ready.",
      },
      {
        src: "/gallery/critical-care-1.jpg",
        alt: "Emergency triage",
        caption:
          "Rapid triage and stabilisation after trauma. Pain relief and IV access are always first.",
      },
      {
        src: "/gallery/critical-care-2.jpg",
        alt: "Critical care monitoring",
        caption:
          "Continuous monitoring during critical care — every parameter tracked, every change acted on.",
      },
      {
        src: "/gallery/critical-care-3.jpg",
        alt: "Emergency treatment in progress",
        caption:
          "Calm, focused emergency care when it matters most. Our protocols are rehearsed and precise.",
      },
      {
        src: "/gallery/critical-care-4.jpg",
        alt: "Patient recovering after emergency",
        caption:
          "Recovery after a critical episode — close monitoring continues until the patient is stable.",
      },
    ],
  },
  {
    key: "housecalls",
    title: "Farm & House Calls",
    description:
      "Mobile vet care for pets at home and livestock visits across Central Kenya.",
    icon: FaTruck,
    cover: "/gallery/house-farm-visits.jpg",
    photos: [
      {
        src: "/gallery/house-farm-visits.jpg",
        alt: "Farm and house call visit",
        caption:
          "Herd health assessment on a dairy farm in Kiambu County — body condition, udder health, and parasite load.",
      },
      {
        src: "/gallery/house-farm-visits-1.jpg",
        alt: "Livestock farm visit",
        caption:
          "Confirming pregnancy using our portable ultrasound — results right there in the field.",
      },
      {
        src: "/gallery/house-farm-visits-2.jpg",
        alt: "Home visit for a pet",
        caption:
          "A gentle wellness exam at home for pets who find clinic visits stressful.",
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
      "A tour of our South B facility — reception, exam rooms, lab, and pharmacy.",
    icon: FaBuilding,
    cover: "/gallery/clinic-exterior.jpg",
    photos: [
      {
        src: "/gallery/clinic-exterior.jpg",
        alt: "The Animal Doctor clinic entrance",
        caption:
          "Our South B clinic — designed to feel welcoming from the moment you walk through the door.",
      },
      {
        src: "/gallery/founder-vet-clinic.jpg",
        alt: "Founder at the clinic",
        caption:
          "Dr. Sarah Kamau, founder — building a clinic where every animal is treated like family.",
      },
      {
        src: "/gallery/appointment.jpg",
        alt: "Booking an appointment at reception",
        caption:
          "Easy appointment booking at reception or online — we work around your schedule.",
      },
      {
        src: "/gallery/happy-client.jpg",
        alt: "Happy client and pet at clinic",
        caption:
          "A happy client leaving with their healthy pet — the moment that makes everything worthwhile.",
      },
      {
        src: "/gallery/pet-care.jpg",
        alt: "Pet care at the clinic",
        caption:
          "Attentive, unhurried care in a calm environment — the standard we hold ourselves to every day.",
      },
    ],
  },
  {
    key: "nutrition",
    title: "Nutrition & Advice",
    description:
      "Dietary consultations, prescription diets, and feeding guidance.",
    icon: FaHeart,
    cover: "/gallery/dog-nutrition.jpg",
    photos: [
      {
        src: "/gallery/dog-nutrition.jpg",
        alt: "Dog nutrition consultation",
        caption:
          "A personalised nutrition plan makes a visible difference — better coat, healthier weight, more energy.",
      },
      {
        src: "/gallery/cat-pain-signs.jpg",
        alt: "Cat health and dietary assessment",
        caption:
          "Recognising pain and discomfort informs dietary and treatment decisions for chronic conditions.",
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
