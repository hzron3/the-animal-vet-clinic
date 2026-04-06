import Image from "next/image";
import Link from "next/link";
import {
  FaCheck,
  FaArrowRight,
  FaPaw,
  FaPhoneAlt,
  FaChevronDown,
  FaCalendarAlt,
  FaWhatsapp,
} from "react-icons/fa";

/* ─── Brand palette ─── */
export const C = {
  green: "#5C6A47",
  greenDark: "#404931",
  greenDeep: "#303725",
  beige: "#D2B48C",
  beigeLt: "#E8D5B7",
  cream: "#F5EDE0",
  navy: "#1E2A1E",
};

/* ─── Types ─── */

export interface FAQ {
  q: string;
  a: string;
}

export interface RelatedService {
  name: string;
  href: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ServiceHighlight {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export interface ServicePageProps {
  /* Hero */
  badge: string;
  badgeIcon: React.ComponentType<{ className?: string }>;
  title: string;
  tagline: string;
  heroImage: string;
  heroImageAlt: string;

  /* Body */
  intro: string[];
  highlights: ServiceHighlight[];
  includes: string[];

  /* Process (optional) */
  process?: { step: number; title: string; description: string }[];

  /* Pricing hint (optional) */
  pricingNote?: string;

  /* Gallery row */
  gallery?: { src: string; alt: string }[];

  /* FAQ */
  faqs: FAQ[];

  /* Related */
  related: RelatedService[];

  /* Emergency variant */
  isEmergency?: boolean;
}

/* ─── Sub-components ─── */

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-sm text-gray-600"
        >
          <FaCheck
            className="mt-0.5 h-3.5 w-3.5 shrink-0"
            style={{ color: C.green }}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function FAQSection({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <details
          key={i}
          className="group rounded-xl border border-gray-100 bg-white shadow-sm"
        >
          <summary
            className="flex cursor-pointer items-center justify-between px-6 py-4 text-sm font-semibold"
            style={{ color: C.navy }}
          >
            {faq.q}
            <FaChevronDown className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="px-6 pb-5 text-sm/6 text-gray-600">{faq.a}</div>
        </details>
      ))}
    </div>
  );
}

/* ─── Layout ─── */

export default function ServicePageLayout({
  badge,
  badgeIcon: BadgeIcon,
  title,
  tagline,
  heroImage,
  heroImageAlt,
  intro,
  highlights,
  includes,
  process,
  pricingNote,
  gallery,
  faqs,
  related,
  isEmergency = false,
}: ServicePageProps) {
  return (
    <main>
      {/* ━━ Hero ━━ */}
      <section className="relative overflow-hidden px-6 pt-20 pb-0 lg:px-8 lg:pt-28">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: isEmergency
              ? `linear-gradient(170deg, #FDF2F2 0%, white 50%)`
              : `linear-gradient(170deg, ${C.cream} 0%, white 50%)`,
          }}
        />

        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-gray-400">
            <Link href="/" className="hover:text-gray-600 transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/our-services"
              className="hover:text-gray-600 transition-colors"
            >
              Services
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: C.green }}>{title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Text */}
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-widest"
                style={
                  isEmergency
                    ? { backgroundColor: "#FEE2E2", color: "#DC2626" }
                    : { backgroundColor: C.cream, color: C.green }
                }
              >
                <BadgeIcon className="h-3 w-3" />
                {badge}
              </div>
              <h1
                className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl"
                style={{ color: C.navy }}
              >
                {title}
              </h1>
              <p className="mt-3 text-xl font-medium text-gray-400">
                {tagline}
              </p>
              <p className="mt-6 text-sm/6 text-gray-600">{intro[0]}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {isEmergency ? (
                  <Link
                    href="tel:+254700000000"
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-red-700"
                  >
                    <FaPhoneAlt className="h-3.5 w-3.5" />
                    Call emergency line
                  </Link>
                ) : (
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
                    style={{ backgroundColor: C.green }}
                  >
                    <FaCalendarAlt className="h-3.5 w-3.5" />
                    Book this service
                  </Link>
                )}
                <Link
                  href="https://wa.me/254700000000"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors hover:bg-gray-50"
                  style={{
                    borderColor: isEmergency ? "#DC2626" : C.green,
                    color: isEmergency ? "#DC2626" : C.green,
                  }}
                >
                  <FaWhatsapp className="h-4 w-4" />
                  WhatsApp us
                </Link>
              </div>
            </div>

            {/* Hero image */}
            <div
              className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl"
              style={{ backgroundColor: C.cream }}
            >
              <Image
                src={heroImage}
                alt={heroImageAlt}
                width={700}
                height={525}
                className="size-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ━━ Detailed intro ━━ */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl">
            {intro.slice(1).map((p, i) => (
              <p key={i} className="mt-4 text-sm/6 text-gray-600 first:mt-0">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Highlights grid ━━ */}
      <section
        className="px-6 pb-20 lg:px-8"
        style={{ backgroundColor: C.cream + "40" }}
      >
        <div className="mx-auto max-w-7xl -mt-1 pt-16 pb-16">
          <h2
            className="text-center text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: C.navy }}
          >
            Why choose us for {title.toLowerCase()}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ backgroundColor: C.cream, color: C.green }}
                >
                  <h.icon className="h-4 w-4" />
                </div>
                <h3
                  className="mt-4 text-base font-semibold"
                  style={{ color: C.navy }}
                >
                  {h.title}
                </h3>
                <p className="mt-2 text-sm/6 text-gray-600">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ What's included ━━ */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h2
                className="text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: C.navy }}
              >
                What's included
              </h2>
              <p className="mt-3 text-sm/6 text-gray-500">
                Every {title.toLowerCase()} appointment at The Animal Doctor
                includes the following as standard.
              </p>
              {pricingNote && (
                <div
                  className="mt-6 rounded-xl p-4"
                  style={{ backgroundColor: C.cream }}
                >
                  <p className="text-sm text-gray-600">
                    <span
                      className="font-semibold"
                      style={{ color: C.greenDark }}
                    >
                      Pricing:
                    </span>{" "}
                    {pricingNote}
                  </p>
                </div>
              )}
            </div>
            <CheckList items={includes} />
          </div>
        </div>
      </section>

      {/* ━━ Process / How it works (optional) ━━ */}
      {process && process.length > 0 && (
        <section
          className="px-6 py-20 lg:px-8"
          style={{ backgroundColor: C.greenDeep }}
        >
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How it works
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((s) => (
                <div
                  key={s.step}
                  className="relative rounded-xl p-6"
                  style={{ backgroundColor: C.greenDark }}
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundColor: C.green }}
                  >
                    {s.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm/6" style={{ color: C.beigeLt }}>
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ━━ Gallery row (optional) ━━ */}
      {gallery && gallery.length > 0 && (
        <section className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  className="aspect-square overflow-hidden rounded-xl shadow-lg"
                  style={{ backgroundColor: C.cream }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={400}
                    height={400}
                    className="size-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ━━ FAQ ━━ */}
      <section
        className="px-6 py-20 lg:px-8"
        style={{ backgroundColor: C.cream + "40" }}
      >
        <div className="mx-auto max-w-3xl">
          <h2
            className="mb-8 text-center text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: C.navy }}
          >
            Frequently asked questions
          </h2>
          <FAQSection faqs={faqs} />
        </div>
      </section>

      {/* ━━ Related services ━━ */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2
            className="text-center text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: C.navy }}
          >
            Related services
          </h2>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = C.cream)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "white")
                }
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: C.cream, color: C.green }}
                >
                  <r.icon className="h-4 w-4" />
                </span>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: C.navy }}
                  >
                    {r.name}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {r.description}
                  </p>
                </div>
                <FaArrowRight
                  className="ml-auto mt-1 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ color: C.green }}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Bottom CTA ━━ */}
      <section
        className="px-6 py-16 lg:px-8"
        style={{ backgroundColor: C.cream }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: C.navy }}
          >
            {isEmergency ? "Don't wait — call now." : "Ready to book?"}
          </h2>
          <p className="mt-3 text-gray-500">
            {isEmergency
              ? "Our 24/7 emergency team is standing by. Every minute counts."
              : "Schedule an appointment online or reach out on WhatsApp and we'll get back to you within 2 hours."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {isEmergency ? (
              <Link
                href="tel:+254700000000"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-red-700"
              >
                <FaPhoneAlt className="h-3.5 w-3.5" />
                Emergency: +254 700 000 000
              </Link>
            ) : (
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
                style={{ backgroundColor: C.green }}
              >
                Book an appointment
              </Link>
            )}
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors hover:bg-white"
              style={{ borderColor: C.green, color: C.green }}
            >
              View all services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
