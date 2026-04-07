"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaPaw,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const C = {
  green: "#5C6A47",
  greenDark: "#404931",
  greenDeep: "#303725",
  beige: "#D2B48C",
  beigeLt: "#E8D5B7",
  cream: "#F5EDE0",
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: C.greenDeep }}>
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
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
              <span className="hidden sm:block text-[15px] font-bold text-gray-100 leading-tight">
                The Animal
                <br />
                <span style={{ color: C.beigeLt }}>Doctor Vet Clinic</span>
              </span>
            </Link>
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: C.beigeLt }}
            >
              Providing compassionate, professional veterinary care for pets in
              South B and nearby communities.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[
                {
                  icon: FaFacebookF,
                  href: "https://facebook.com",
                  label: "Facebook",
                },
                {
                  icon: FaInstagram,
                  href: "https://instagram.com",
                  label: "Instagram",
                },
                { icon: FaTwitter, href: "https://twitter.com", label: "X" },
                {
                  icon: FaWhatsapp,
                  href: "https://wa.me/254700000000",
                  label: "WhatsApp",
                },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-xl transition-colors duration-200"
                  style={{ backgroundColor: C.greenDark, color: C.beigeLt }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = C.green;
                    e.currentTarget.style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = C.greenDark;
                    e.currentTarget.style.color = C.beigeLt;
                  }}
                >
                  <s.icon className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: C.beige }}
            >
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { name: "About Us", href: "/about-us" },
                { name: "Services", href: "/our-services" },
                { name: "Gallery", href: "/our-gallery" },
                { name: "Blog", href: "/our-blog" },
                { name: "Contact Us", href: "/contact-us" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: C.beigeLt }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = C.beigeLt)
                    }
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: C.beige }}
            >
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                {
                  name: "Wellness Exams",
                  href: "/our-services/wellness-service",
                },
                {
                  name: "Vaccinations",
                  href: "/our-services/vaccinations-service",
                },
                { name: "Surgery", href: "/our-services/surgery-service" },
                { name: "Dental Care", href: "/our-services/dental-service" },
                { name: "Grooming", href: "/our-services/grooming-service" },
                { name: "Emergency", href: "/our-services/emergency-service" },
              ].map((s) => (
                <li key={s.name}>
                  <Link
                    href={s.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: C.beigeLt }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = C.beigeLt)
                    }
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: C.beige }}
            >
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: C.beige }}
                />
                <span className="text-sm" style={{ color: C.beigeLt }}>
                  South B, Nairobi
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: C.beige }}
                />
                <Link
                  href="tel:+254700000000"
                  className="text-sm transition-colors duration-200"
                  style={{ color: C.beigeLt }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = C.beigeLt)
                  }
                >
                  +254 700 000 000
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: C.beige }}
                />
                <Link
                  href="mailto:info@theanimaldoctor.co.ke"
                  className="text-sm transition-colors duration-20"
                  style={{ color: C.beigeLt }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = C.beigeLt)
                  }
                >
                  info@theanimaldoctor.co.ke
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: C.beige, color: C.greenDeep }}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: `1px solid ${C.greenDark}` }}>
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div
            className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs"
            style={{ color: C.green }}
          >
            <span>
              &copy; {currentYear} The Animal Doctor Vet Clinic. All rights
              reserved.
            </span>

            <a
              href="https://anexwaresystems.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: C.green }}
            >
              Built by Anexware Systems™
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
