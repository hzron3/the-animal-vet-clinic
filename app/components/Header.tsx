"use client";

import { useState, useRef, useEffect } from "react";
import {
  FaHeart,
  FaShieldAlt,
  FaCut,
  FaFlask,
  FaTruck,
  FaUsers,
  FaImages,
  FaCalendarAlt,
  FaWhatsapp,
  FaPhone,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaSignInAlt,
  FaHome,
  FaTooth,
} from "react-icons/fa";
import { MdSpa, MdEmergency } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";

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

const services = [
  {
    name: "Wellness Exams",
    description: "Routine check-ups and preventive care for your pet",
    href: "/our-services/wellness-service",
    icon: FaHeart,
  },
  {
    name: "Vaccinations & Deworming",
    description: "Core and lifestyle vaccines plus parasite prevention",
    href: "/our-services/vaccinations-service",
    icon: FaShieldAlt,
  },
  {
    name: "Spay, Neuter & Surgery",
    description: "Safe sterilisation and soft-tissue procedures",
    href: "/our-services/surgery-service",
    icon: FaCut,
  },
  {
    name: "Dental Care",
    description: "Teeth cleaning, extractions, and oral exams",
    href: "/our-services/dental-service",
    icon: FaTooth,
  },
  {
    name: "Lab & Diagnostics",
    description: "Blood tests, X-rays, ultrasound, and urinalysis",
    href: "/our-services/diagnostics-service",
    icon: FaFlask,
  },
  {
    name: "Pet Grooming",
    description: "Baths, trims, nail clipping, and ear care",
    href: "/our-services/grooming-service",
    icon: MdSpa,
  },
  {
    name: "Emergency & Critical Care",
    description: "24/7 urgent treatment for accidents or trauma",
    href: "/our-services/emergency-service",
    icon: MdEmergency,
  },
  {
    name: "House & Farm Visits",
    description: "Mobile vet care at home or on your farm",
    href: "/our-services/housecalls-service",
    icon: FaTruck,
  },
];

const aboutItems = [
  {
    name: "Our Story",
    description: "How The Animal Doctor began in Nairobi",
    href: "/about-us#story",
    icon: FaHome,
  },
  {
    name: "Meet the Vets",
    description: "Our qualified and passionate veterinary team",
    href: "/about-us#team",
    icon: FaUsers,
  },
];

const quickActions = [
  { name: "Book appointment", href: "/book-appointment", icon: FaCalendarAlt },
  {
    name: "WhatsApp us",
    href: "https://wa.me/254700000000",
    icon: FaWhatsapp,
  },
  { name: "Call now", href: "tel:+254700000000", icon: FaPhone },
];

const simpleLinks = [
  { name: "Gallery", href: "/our-gallery" },
  { name: "Blog", href: "/our-blog" },
  { name: "Contact Us", href: "/contact-us" },
];

/* ─── Dropdown (desktop) ─── */

interface DropdownProps {
  label: string;
  children: React.ReactNode;
  wide?: boolean;
}

function Dropdown({ label, children, wide }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        className="flex items-center gap-x-1 text-[15px] font-semibold text-gray-800 transition-colors duration-200 focus:outline-none"
        style={{ "--hover": C.green } as React.CSSProperties}
        onMouseEnter={(e) => (e.currentTarget.style.color = C.green)}
        onMouseLeave={(e) => (e.currentTarget.style.color = "")}
      >
        {label}
        <FaChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute left-1/2 z-50 pt-4 -translate-x-1/2 transition-all duration-200
          ${wide ? "w-[640px]" : "w-72"}
          ${
            open
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }
        `}
      >
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-4 rotate-45 bg-white border-l border-t border-gray-200" />
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─── Accordion (mobile) ─── */

interface AccordionProps {
  label: string;
  children: React.ReactNode;
}

function Accordion({ label, children }: AccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3 text-[15px] font-semibold text-gray-900"
      >
        {label}
        <FaChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-250 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-3 space-y-0.5">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Header ─── */

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* ── Sticky header bar ── */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <nav
          aria-label="Global"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-x-3 group">
            <Image
              src="/animal-doctor-logo.png"
              alt="The Animal Doctor Vet Clinic"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full ring-2 transition-all duration-200"
              style={{ ringColor: C.beige } as unknown as React.CSSProperties}
            />
            <span className="hidden sm:block text-[15px] font-bold text-gray-900 leading-tight">
              The Animal
              <br />
              <span style={{ color: C.green }}>Doctor Clinic</span>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden lg:flex lg:items-center lg:gap-x-8">
            {/* About dropdown */}
            <Dropdown label="About">
              <div className="p-4 space-y-1">
                {aboutItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group flex items-center gap-x-4 rounded-xl p-3 transition-colors duration-150"
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = C.cream)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "")
                    }
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200"
                      style={{ backgroundColor: C.cream, color: C.green }}
                      ref={(el) => {
                        if (!el) return;
                        const parent = el.closest("a");
                        if (!parent) return;
                        parent.addEventListener("mouseenter", () => {
                          el.style.backgroundColor = C.green;
                          el.style.color = "white";
                        });
                        parent.addEventListener("mouseleave", () => {
                          el.style.backgroundColor = C.cream;
                          el.style.color = C.green;
                        });
                      }}
                    >
                      <item.icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-gray-900">
                        {item.name}
                      </span>
                      <span className="block text-xs text-gray-500 mt-0.5">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </Dropdown>

            {/* Services mega-dropdown */}
            <Dropdown label="Services" wide>
              <div className="p-5 grid grid-cols-2 gap-1">
                {services.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group flex items-center gap-x-4 rounded-xl p-3 transition-colors duration-150"
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = C.cream)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "")
                    }
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200"
                      style={{ backgroundColor: C.cream, color: C.green }}
                      ref={(el) => {
                        if (!el) return;
                        const parent = el.closest("a");
                        if (!parent) return;
                        parent.addEventListener("mouseenter", () => {
                          el.style.backgroundColor = C.green;
                          el.style.color = "white";
                        });
                        parent.addEventListener("mouseleave", () => {
                          el.style.backgroundColor = C.cream;
                          el.style.color = C.green;
                        });
                      }}
                    >
                      <item.icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-gray-900">
                        {item.name}
                      </span>
                      <span className="block text-xs text-gray-500 mt-0.5 leading-snug">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              {/* Quick actions footer */}
              <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100 bg-gray-50/80">
                {quickActions.map((action) => (
                  <Link
                    key={action.name}
                    href={action.href}
                    className="flex flex-col items-center gap-y-1 py-3 text-xs font-semibold text-gray-600 transition-colors duration-150"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = C.cream;
                      e.currentTarget.style.color = C.green;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "";
                      e.currentTarget.style.color = "";
                    }}
                  >
                    <action.icon aria-hidden="true" className="h-4 w-4" />
                    {action.name}
                  </Link>
                ))}
              </div>
            </Dropdown>

            {/* Simple links */}
            {simpleLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[15px] font-semibold text-gray-800 transition-colors duration-200"
                onMouseEnter={(e) => (e.currentTarget.style.color = C.green)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "")}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* ── Desktop CTA buttons ── */}
          <div className="hidden lg:flex lg:items-center lg:gap-x-3">
            <Link
              href="/book-appointment"
              className="rounded-full px-5 py-2 text-sm font-semibold text-white shadow-sm transition-opacity duration-200 hover:opacity-90"
              style={{ backgroundColor: C.green }}
            >
              Book Now
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-x-1.5 rounded-full border px-4 py-2 text-sm font-semibold text-gray-700 transition-colors duration-200"
              style={{ borderColor: "#d1d5db" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = C.green;
                e.currentTarget.style.color = C.green;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#d1d5db";
                e.currentTarget.style.color = "";
              }}
            >
              <FaSignInAlt className="h-3.5 w-3.5" />
              Log in
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden -m-2 inline-flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <span className="sr-only">Open main menu</span>
            <FaBars aria-hidden="true" className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Mobile menu — outside <header> to avoid stacking */}

      {/* Backdrop */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-[9998] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-[9999] w-full max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-x-3">
            <Image
              src="/animal-doctor-logo.png"
              alt="The Animal Doctor Vet Clinic"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full"
            />
            <span className="text-[14px] font-bold text-gray-900 leading-tight">
              The Animal <br />
              <span style={{ color: C.green }}>Doctor Clinic</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="-m-2 rounded-lg p-2 text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <span className="sr-only">Close menu</span>
            <FaTimes aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="overflow-y-auto h-[calc(100vh-73px)] px-5 py-4">
          {/* Services accordion */}
          <Accordion label="Services">
            {services.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-x-3 rounded-lg py-2.5 px-3 text-sm font-medium text-gray-800 transition-colors"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = C.cream;
                  e.currentTarget.style.color = C.green;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "";
                  e.currentTarget.style.color = "";
                }}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
                  style={{ backgroundColor: C.cream, color: C.green }}
                >
                  <item.icon aria-hidden="true" className="h-4 w-4" />
                </span>
                {item.name}
              </Link>
            ))}
          </Accordion>

          {/* About accordion */}
          <Accordion label="About">
            {aboutItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-x-3 rounded-lg py-2.5 px-3 text-sm font-medium text-gray-800 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = C.cream;
                  e.currentTarget.style.color = C.green;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "";
                  e.currentTarget.style.color = "";
                }}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
                  style={{ backgroundColor: C.cream, color: C.green }}
                >
                  <item.icon aria-hidden="true" className="h-4 w-4" />
                </span>
                {item.name}
              </Link>
            ))}
          </Accordion>

          {/* Simple links */}
          <div className="border-b border-gray-100 py-2">
            {simpleLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block py-3 text-[15px] font-semibold text-gray-900 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                onMouseEnter={(e) => (e.currentTarget.style.color = C.green)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "")}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile CTAs */}
          <div className="mt-5 space-y-3">
            <Link
              href="/book-appointment"
              className="flex items-center justify-center gap-x-2 rounded-xl py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              onClick={() => setMobileMenuOpen(false)}
              style={{ backgroundColor: C.green }}
            >
              <FaCalendarAlt className="h-4 w-4" />
              Book an Appointment
            </Link>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="tel:+254700000000"
                className="flex items-center justify-center gap-x-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.green;
                  e.currentTarget.style.color = C.green;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "";
                  e.currentTarget.style.color = "";
                }}
              >
                <FaPhone className="h-3.5 w-3.5" style={{ color: C.green }} />
                Call
              </Link>
              <Link
                href="https://wa.me/254700000000"
                className="flex items-center justify-center gap-x-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.green;
                  e.currentTarget.style.color = C.green;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "";
                  e.currentTarget.style.color = "";
                }}
              >
                <FaWhatsapp className="h-4 w-4" style={{ color: C.green }} />
                WhatsApp
              </Link>
            </div>

            <Link
              href="/login"
              className="flex items-center justify-center gap-x-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = C.green;
                e.currentTarget.style.color = C.green;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "";
                e.currentTarget.style.color = "";
              }}
            >
              <FaSignInAlt className="h-3.5 w-3.5" />
              Log in
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
