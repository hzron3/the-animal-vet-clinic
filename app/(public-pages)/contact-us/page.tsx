"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaw,
  FaPaperPlane,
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

/* ─── Contact details ─── */
const CONTACT_INFO = [
  {
    icon: FaPhone,
    label: "Call us",
    value: "+254 700 000 000",
    href: "tel:+254700000000",
    note: "Mon–Fri 8am–6pm, Sat 9am–4pm",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "+254 700 000 000",
    href: "https://wa.me/254700000000",
    note: "Quick responses during business hours",
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: "info@theanimaldoctor.co.ke",
    href: "mailto:info@theanimaldoctor.co.ke",
    note: "We reply within 24 hours",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Visit us",
    value: "1st Floor, XYC, South B",
    href: "https://maps.google.com/?q=SouthB+Nairobi",
    note: "Nairobi, Kenya",
  },
];

/* ─── Inquiry types ─── */
const INQUIRY_TYPES = [
  "General inquiry",
  "Book an appointment",
  "Farm / livestock visit",
  "Emergency",
  "Grooming",
  "Feedback",
  "Other",
];

/* ─── Input component ─── */
function FormInput({
  label,
  id,
  type = "text",
  placeholder,
  required = false,
  value,
  onChange,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium mb-1.5"
        style={{ color: C.navy }}
      >
        {label}
        {required && <span style={{ color: C.green }}> *</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors duration-200 placeholder:text-gray-400 focus:border-transparent focus:ring-2"
        style={
          {
            "--tw-ring-color": C.green,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

/* ─── Page ─── */
export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    petName: "",
    message: "",
  });

  const set = (field: keyof typeof form) => (val: string) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // TODO: wire up to your API / email service
    console.log("Form submitted:", form);
  };

  return (
    <main className="px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* ── Header ── */}
        <div className="max-w-2xl">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
            style={{ backgroundColor: C.cream, color: C.greenDark }}
          >
            <FaPaw className="h-3.5 w-3.5" style={{ color: C.green }} />
            Get in touch
          </div>
          <h1
            className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl"
            style={{ color: C.navy }}
          >
            We'd love to hear from you.
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Whether you need an appointment, have a question about your pet, or
            want to arrange a farm visit — reach out and we'll get back to you
            promptly.
          </p>
        </div>

        {/* ── Contact cards ── */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_INFO.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={
                item.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:border-transparent hover:shadow-md"
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = C.cream)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "white")
              }
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 group-hover:text-white"
                style={{
                  backgroundColor: C.cream,
                  color: C.green,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = C.green;
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = C.cream;
                  e.currentTarget.style.color = C.green;
                }}
              >
                <item.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  {item.label}
                </p>
                <p
                  className="mt-1 truncate text-sm font-semibold"
                  style={{ color: C.navy }}
                >
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">{item.note}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* ── Form + Map grid ── */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-gray-100 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* ── Left: Form ── */}
            <div className="p-8 sm:p-10 lg:p-12">
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: C.navy }}
              >
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Fill in the details below and our team will respond within 24
                hours.
              </p>

              <div className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormInput
                    label="Full name"
                    id="name"
                    placeholder="e.g. Jane Wanjiku"
                    required
                    value={form.name}
                    onChange={set("name")}
                  />
                  <FormInput
                    label="Phone number"
                    id="phone"
                    type="tel"
                    placeholder="0712 345 678"
                    value={form.phone}
                    onChange={set("phone")}
                  />
                </div>

                <FormInput
                  label="Email address"
                  id="email"
                  type="email"
                  placeholder="jane@example.com"
                  required
                  value={form.email}
                  onChange={set("email")}
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Inquiry type */}
                  <div>
                    <label
                      htmlFor="inquiryType"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: C.navy }}
                    >
                      Inquiry type
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={(e) => set("inquiryType")(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors duration-200 focus:border-transparent focus:ring-2"
                      style={
                        {
                          "--tw-ring-color": C.green,
                        } as React.CSSProperties
                      }
                    >
                      <option value="">Select one…</option>
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Pet name */}
                  <FormInput
                    label="Pet's name (optional)"
                    id="petName"
                    placeholder="e.g. Simba"
                    value={form.petName}
                    onChange={set("petName")}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: C.navy }}
                  >
                    Message <span style={{ color: C.green }}>*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us how we can help…"
                    required
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors duration-200 placeholder:text-gray-400 focus:border-transparent focus:ring-2"
                    style={
                      {
                        "--tw-ring-color": C.green,
                      } as React.CSSProperties
                    }
                  />
                </div>

                {/* Submit */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity duration-200 hover:opacity-90"
                  style={{ backgroundColor: C.green }}
                >
                  <FaPaperPlane className="h-3.5 w-3.5" />
                  Send message
                </button>
              </div>

              {/* Quick contact row */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-t border-gray-100 pt-6">
                <Link
                  href="mailto:info@theanimaldoctor.co.ke"
                  className="flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
                >
                  <FaEnvelope
                    className="h-3.5 w-3.5"
                    style={{ color: C.green }}
                  />
                  info@theanimaldoctor.co.ke
                </Link>
                <Link
                  href="tel:+254700000000"
                  className="flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
                >
                  <FaPhone className="h-3.5 w-3.5" style={{ color: C.green }} />
                  +254 700 000 000
                </Link>
              </div>
            </div>

            {/* ── Right: Map + info strip ── */}
            <div
              className="relative flex flex-col"
              style={{ backgroundColor: C.greenDeep }}
            >
              {/* Map */}
              <div className="relative min-h-[350px] flex-1">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7977.549074472494!2d36.82745199332394!3d-1.3106166186464348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11a9d644a551%3A0xffc84960ca560e99!2sSouth%20B%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1775546184846!5m2!1sen!2ske"
                  title="The Animal Doctor Vet Clinic location"
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Info strip */}
              <div className="p-6" style={{ backgroundColor: C.greenDark }}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: C.beige }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Address
                      </p>
                      <p
                        className="mt-0.5 text-xs leading-relaxed"
                        style={{ color: C.beigeLt }}
                      >
                        1st Floor, XYC House
                        <br />
                        South B, Nairobi
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaClock
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: C.beige }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">Hours</p>
                      <p
                        className="mt-0.5 text-xs leading-relaxed"
                        style={{ color: C.beigeLt }}
                      >
                        Mon–Fri: 8am – 6pm
                        <br />
                        Sat: 9am – 4pm
                        <br />
                        Sun: Emergencies only
                      </p>
                    </div>
                  </div>
                </div>

                {/* Emergency call-out */}
                <div
                  className="mt-4 flex items-center gap-3 rounded-lg px-4 py-3"
                  style={{ backgroundColor: `${C.greenDeep}` }}
                >
                  <FaPhone
                    className="h-4 w-4 shrink-0"
                    style={{ color: C.beige }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      24/7 Emergency Line
                    </p>
                    <Link
                      href="tel:+254700000000"
                      className="text-sm font-bold"
                      style={{ color: C.beige }}
                    >
                      +254 700 000 000
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
