"use client";
import Link from "next/link";
import Image from "next/image";
import {
  FaHome,
  FaCalendarAlt,
  FaPhone,
  FaWhatsapp,
  FaSearch,
  FaPaw,
} from "react-icons/fa";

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

const QUICK_LINKS = [
  {
    icon: FaHome,
    label: "Home",
    desc: "Back to the main page",
    href: "/",
  },
  {
    icon: FaCalendarAlt,
    label: "Book appointment",
    desc: "Schedule a visit online",
    href: "/book-appointment",
  },
  {
    icon: FaSearch,
    label: "Our services",
    desc: "Browse what we offer",
    href: "/our-services",
  },
  {
    icon: FaPhone,
    label: "Contact us",
    desc: "Get in touch directly",
    href: "/contact-us",
  },
];

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-69px)] px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid min-h-[calc(100vh-69px)] grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-0">
          {/* ── Left: Image ── */}
          <div className="relative max-lg:order-last max-lg:mx-auto max-lg:max-w-md">
            <div
              className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl outline-1 -outline-offset-1 outline-black/10"
              style={{ backgroundColor: C.cream }}
            >
              {/* Replace with your own image, e.g. a curious dog/cat looking around a corner */}
              <Image
                src="https://placehold.co/600x400"
                alt="Curious pet looking around"
                width={600}
                height={750}
                unoptimized
                className="size-full object-cover"
              />
            </div>

            {/* Decorative paw badge floating on the image */}
            <div
              className="absolute -right-4 -bottom-4 flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg lg:-right-6 lg:-bottom-6"
              style={{ backgroundColor: C.green }}
            >
              <FaPaw className="h-8 w-8 text-white" />
            </div>
          </div>

          {/* ── Right: Text content ── */}
          <div className="max-lg:text-center">
            {/* 404 badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
              style={{ backgroundColor: C.cream, color: C.greenDark }}
            >
              <FaPaw className="h-3.5 w-3.5" style={{ color: C.green }} />
              Error 404
            </div>

            {/* Headline */}
            <h1
              className="mt-5 text-4xl font-bold tracking-tighter sm:text-5xl lg:text-6xl"
              style={{ color: C.navy }}
            >
              This page has wandered off.
            </h1>
            <p className="mt-4 max-w-md text-lg text-gray-500 max-lg:mx-auto">
              Looks like the page you're looking for has gone exploring. Let's
              get you back on track.
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3 max-lg:justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
                style={{ backgroundColor: C.green }}
              >
                <FaHome className="h-3.5 w-3.5" />
                Go home
              </Link>
              <Link
                href="/book-appointment"
                className="inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition hover:bg-gray-50"
                style={{ borderColor: C.green, color: C.green }}
              >
                <FaCalendarAlt className="h-3.5 w-3.5" />
                Book appointment
              </Link>
              <Link
                href="https://wa.me/254700000000"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp
              </Link>
            </div>

            {/* Divider */}
            <div className="mt-10 flex items-center gap-4">
              <hr className="flex-1 border-gray-200" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Or try these
              </span>
              <hr className="flex-1 border-gray-200" />
            </div>

            {/* Quick links */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-200 hover:border-transparent hover:shadow-md"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = C.cream)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "white")
                  }
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200"
                    style={{ backgroundColor: C.cream, color: C.green }}
                  >
                    <link.icon className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <span
                      className="block text-sm font-semibold"
                      style={{ color: C.navy }}
                    >
                      {link.label}
                    </span>
                    <span className="block text-xs text-gray-500">
                      {link.desc}
                    </span>
                  </div>
                  <span
                    className="ml-auto text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    style={{ color: C.green }}
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </Link>
              ))}
            </div>

            {/* Emergency note */}
            <div
              className="mt-8 rounded-xl px-6 py-4"
              style={{ backgroundColor: C.cream }}
            >
              <p className="text-sm text-gray-600 max-lg:text-center">
                <span className="font-semibold" style={{ color: C.greenDark }}>
                  Have an emergency?
                </span>{" "}
                Our 24/7 line is always open —{" "}
                <Link
                  href="tel:+254700000000"
                  className="font-semibold underline"
                  style={{ color: C.green }}
                >
                  +254 700 000 000
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
