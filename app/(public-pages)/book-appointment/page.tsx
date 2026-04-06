"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import {
  FaPaw,
  FaCalendarAlt,
  FaUser,
  FaDog,
  FaNotesMedical,
  FaClock,
  FaCheck,
  FaChevronRight,
  FaPhone,
  FaExclamationTriangle,
  FaInfoCircle,
} from "react-icons/fa";
import { MdPets } from "react-icons/md";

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

/* ─── Options data ─── */

const SPECIES_OPTIONS = [
  "Dog",
  "Cat",
  "Rabbit",
  "Bird",
  "Hamster / Guinea Pig",
  "Tortoise / Turtle",
  "Fish",
  "Other",
];

const BREED_MAP: Record<string, string[]> = {
  Dog: [
    "Mixed / Local breed",
    "German Shepherd",
    "Labrador Retriever",
    "Rottweiler",
    "Poodle / Maltipoo",
    "Chihuahua",
    "Boerboel",
    "Bulldog",
    "Dachshund",
    "Terrier",
    "Husky",
    "Golden Retriever",
    "Doberman",
    "Great Dane",
    "Other",
  ],
  Cat: [
    "Mixed / Local breed",
    "Persian",
    "Siamese",
    "Maine Coon",
    "British Shorthair",
    "Ragdoll",
    "Bengal",
    "Abyssinian",
    "Sphynx",
    "Other",
  ],
  Rabbit: [
    "Holland Lop",
    "Netherland Dwarf",
    "Rex",
    "Lionhead",
    "Flemish Giant",
    "Mixed",
    "Other",
  ],
  Bird: [
    "African Grey",
    "Budgerigar",
    "Cockatiel",
    "Lovebird",
    "Parrot",
    "Pigeon",
    "Chicken / Poultry",
    "Other",
  ],
  "Hamster / Guinea Pig": [
    "Syrian Hamster",
    "Dwarf Hamster",
    "Guinea Pig",
    "Other",
  ],
  "Tortoise / Turtle": [
    "Leopard Tortoise",
    "Sulcata",
    "Red-eared Slider",
    "Other",
  ],
  Fish: [
    "Tropical freshwater",
    "Goldfish / Koi",
    "Marine / Saltwater",
    "Other",
  ],
  Other: ["Please specify in notes"],
};

const SEX_OPTIONS = ["Male", "Female", "Unknown"];

const AGE_RANGES = [
  "Under 6 months",
  "6 months – 1 year",
  "1 – 3 years",
  "3 – 7 years",
  "7 – 10 years",
  "Over 10 years",
  "Unknown",
];

const WEIGHT_RANGES = [
  "Under 1 kg",
  "1 – 5 kg",
  "5 – 10 kg",
  "10 – 20 kg",
  "20 – 40 kg",
  "Over 40 kg",
  "Not sure",
];

const VISIT_TYPES = [
  { value: "general_checkup", label: "General check-up", icon: "🩺" },
  { value: "vaccination", label: "Vaccination / Deworming", icon: "💉" },
  { value: "illness_injury", label: "Illness or injury", icon: "🤒" },
  { value: "surgery", label: "Surgery / Procedure", icon: "🔬" },
  { value: "dental", label: "Dental care", icon: "🦷" },
  { value: "grooming", label: "Grooming", icon: "✂️" },
  { value: "lab_diagnostics", label: "Lab tests / Diagnostics", icon: "🧪" },
  { value: "nutrition", label: "Nutrition / Diet consultation", icon: "🥗" },
  { value: "spay_neuter", label: "Spay / Neuter", icon: "🏥" },
  { value: "follow_up", label: "Follow-up visit", icon: "🔄" },
  { value: "emergency", label: "Emergency", icon: "🚨" },
  { value: "other", label: "Other", icon: "📋" },
];

const URGENCY_LEVELS = [
  {
    value: "routine",
    label: "Routine",
    desc: "No rush — next available slot is fine",
    color: "#5C6A47",
  },
  {
    value: "soon",
    label: "Soon",
    desc: "Within the next 2–3 days",
    color: "#B8860B",
  },
  {
    value: "urgent",
    label: "Urgent",
    desc: "Today or tomorrow please",
    color: "#C0392B",
  },
];

const VACCINATION_STATUS = [
  "Up to date",
  "Partially vaccinated",
  "Not vaccinated",
  "Overdue",
  "Unknown / Unsure",
];

const TIME_SLOTS = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
];

const PREFERRED_VETS = [
  "No preference",
  "Dr. Sarah Kamau",
  "Dr. Joseph Otieno",
  "Dr. Amina Wako",
  "Dr. Kevin Mwangi",
];

const HOW_HEARD = [
  "Google search",
  "Social media",
  "Friend / Family referral",
  "Walk-in / Saw the clinic",
  "Returning client",
  "Other",
];

/* ─── Form state ─── */

interface BookingForm {
  /* Owner */
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  /* Pet */
  petName: string;
  species: string;
  breed: string;
  sex: string;
  age: string;
  weight: string;
  neutered: string;
  microchipped: string;
  /* Medical */
  visitType: string;
  urgency: string;
  symptoms: string;
  vaccinationStatus: string;
  allergies: string;
  currentMedications: string;
  previousVetHistory: string;
  /* Appointment */
  preferredDate: string;
  preferredTime: string;
  alternateDate: string;
  alternateTime: string;
  preferredVet: string;
  /* Extra */
  specialNeeds: string;
  howHeard: string;
  consentData: boolean;
  consentSms: boolean;
  additionalNotes: string;
}

const INITIAL: BookingForm = {
  ownerName: "",
  ownerEmail: "",
  ownerPhone: "",
  petName: "",
  species: "",
  breed: "",
  sex: "",
  age: "",
  weight: "",
  neutered: "",
  microchipped: "",
  visitType: "",
  urgency: "routine",
  symptoms: "",
  vaccinationStatus: "",
  allergies: "",
  currentMedications: "",
  previousVetHistory: "",
  preferredDate: "",
  preferredTime: "",
  alternateDate: "",
  alternateTime: "",
  preferredVet: "",
  specialNeeds: "",
  howHeard: "",
  consentData: false,
  consentSms: false,
  additionalNotes: "",
};

/* ─── Reusable components ─── */

function SectionHeading({
  icon: Icon,
  step,
  title,
  subtitle,
}: {
  icon: React.ComponentType<{ className?: string }>;
  step: number;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: C.cream, color: C.green }}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: C.green }}
        >
          Step {step}
        </p>
        <h2 className="text-lg font-bold" style={{ color: C.navy }}>
          {title}
        </h2>
        <p className="mt-0.5 text-sm text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium mb-1.5"
      style={{ color: C.navy }}
    >
      {children}
      {required && <span style={{ color: C.green }}> *</span>}
    </label>
  );
}

const inputClasses =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-transparent focus:ring-2";

/* ─── Page ─── */

export default function BookPage() {
  const [form, setForm] = useState<BookingForm>(INITIAL);

  const set =
    <K extends keyof BookingForm>(key: K) =>
    (val: BookingForm[K]) =>
      setForm((prev) => ({ ...prev, [key]: val }));

  const breeds = useMemo(() => BREED_MAP[form.species] ?? [], [form.species]);

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // TODO: POST to API
    console.log("Booking submitted:", form);
  };

  /* Today's date for date input min */
  const today = new Date().toISOString().split("T")[0];

  return (
    <main className="px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* ── Page header ── */}
        <div className="max-w-2xl">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
            style={{ backgroundColor: C.cream, color: C.greenDark }}
          >
            <FaCalendarAlt className="h-3.5 w-3.5" style={{ color: C.green }} />
            Book an appointment
          </div>
          <h1
            className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl"
            style={{ color: C.navy }}
          >
            Schedule a visit for your pet.
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Complete the form below and we'll confirm your appointment within 2
            hours during business hours. For emergencies, please{" "}
            <Link
              href="tel:+254700000000"
              className="font-semibold underline"
              style={{ color: C.green }}
            >
              call us directly
            </Link>
            .
          </p>
        </div>

        {/* ── Emergency banner ── */}
        <div
          className="mt-8 flex items-center gap-3 rounded-xl border px-5 py-4"
          style={{ borderColor: "#C0392B30", backgroundColor: "#FDF2F2" }}
        >
          <FaExclamationTriangle className="h-5 w-5 shrink-0 text-red-500" />
          <div>
            <p className="text-sm font-semibold text-red-800">
              Is this an emergency?
            </p>
            <p className="text-sm text-red-600">
              If your pet is in critical distress, skip the form and call our
              24/7 emergency line:{" "}
              <Link href="tel:+254700000000" className="font-bold underline">
                +254 700 000 000
              </Link>
            </p>
          </div>
        </div>

        {/* ── Form ── */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-12">
            {/* ─────────────────────────────────────────────
                STEP 1 — Owner details
            ───────────────────────────────────────────── */}
            <section>
              <SectionHeading
                icon={FaUser}
                step={1}
                title="Owner details"
                subtitle="Your contact information so we can confirm the appointment."
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="ownerName" required>
                    Full name
                  </Label>
                  <input
                    id="ownerName"
                    type="text"
                    placeholder="e.g. Jane Wanjiku"
                    required
                    value={form.ownerName}
                    onChange={(e) => set("ownerName")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="ownerPhone" required>
                    Phone number
                  </Label>
                  <input
                    id="ownerPhone"
                    type="tel"
                    placeholder="0712 345 678"
                    required
                    value={form.ownerPhone}
                    onChange={(e) => set("ownerPhone")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="ownerEmail" required>
                    Email address
                  </Label>
                  <input
                    id="ownerEmail"
                    type="email"
                    placeholder="jane@example.com"
                    required
                    value={form.ownerEmail}
                    onChange={(e) => set("ownerEmail")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* ─────────────────────────────────────────────
                STEP 2 — Pet information
            ───────────────────────────────────────────── */}
            <section>
              <SectionHeading
                icon={FaPaw}
                step={2}
                title="Pet information"
                subtitle="Tell us about your animal so the vet can prepare."
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="petName" required>
                    Pet's name
                  </Label>
                  <input
                    id="petName"
                    type="text"
                    placeholder="e.g. Simba"
                    required
                    value={form.petName}
                    onChange={(e) => set("petName")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="species" required>
                    Species
                  </Label>
                  <select
                    id="species"
                    required
                    value={form.species}
                    onChange={(e) => {
                      set("species")(e.target.value);
                      set("breed")("");
                    }}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select species…</option>
                    {SPECIES_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="breed">Breed</Label>
                  <select
                    id="breed"
                    value={form.breed}
                    onChange={(e) => set("breed")(e.target.value)}
                    disabled={!form.species}
                    className={`${inputClasses} disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400`}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">
                      {form.species ? "Select breed…" : "Select species first"}
                    </option>
                    {breeds.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="sex">Sex</Label>
                  <select
                    id="sex"
                    value={form.sex}
                    onChange={(e) => set("sex")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select…</option>
                    {SEX_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="age">Age</Label>
                  <select
                    id="age"
                    value={form.age}
                    onChange={(e) => set("age")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select age range…</option>
                    {AGE_RANGES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="weight">Weight</Label>
                  <select
                    id="weight"
                    value={form.weight}
                    onChange={(e) => set("weight")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select weight range…</option>
                    {WEIGHT_RANGES.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Neutered / Spayed */}
                <div>
                  <Label htmlFor="neutered">Spayed / Neutered?</Label>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {["Yes", "No", "Not sure"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => set("neutered")(opt)}
                        className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                          form.neutered === opt
                            ? "border-transparent text-white shadow-sm"
                            : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                        style={
                          form.neutered === opt
                            ? { backgroundColor: C.green }
                            : undefined
                        }
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Microchipped */}
                <div>
                  <Label htmlFor="microchipped">Microchipped?</Label>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {["Yes", "No", "Not sure"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => set("microchipped")(opt)}
                        className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                          form.microchipped === opt
                            ? "border-transparent text-white shadow-sm"
                            : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                        style={
                          form.microchipped === opt
                            ? { backgroundColor: C.green }
                            : undefined
                        }
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* ─────────────────────────────────────────────
                STEP 3 — Visit & medical details
            ───────────────────────────────────────────── */}
            <section>
              <SectionHeading
                icon={FaNotesMedical}
                step={3}
                title="Visit & medical details"
                subtitle="Help us understand the reason for your visit."
              />

              {/* Visit type cards */}
              <div>
                <Label htmlFor="visitType" required>
                  Reason for visit
                </Label>
                <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {VISIT_TYPES.map((v) => (
                    <button
                      key={v.value}
                      type="button"
                      onClick={() => set("visitType")(v.value)}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-sm font-medium transition-all duration-200 ${
                        form.visitType === v.value
                          ? "border-transparent text-white shadow-sm"
                          : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={
                        form.visitType === v.value
                          ? { backgroundColor: C.green }
                          : undefined
                      }
                    >
                      <span className="text-base">{v.icon}</span>
                      <span className="leading-tight">{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Urgency */}
              <div className="mt-6">
                <Label htmlFor="urgency" required>
                  How urgent is this?
                </Label>
                <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {URGENCY_LEVELS.map((u) => (
                    <button
                      key={u.value}
                      type="button"
                      onClick={() => set("urgency")(u.value)}
                      className={`rounded-xl border p-4 text-left transition-all duration-200 ${
                        form.urgency === u.value
                          ? "ring-2 ring-offset-1 border-transparent"
                          : "border-gray-200 bg-white hover:bg-gray-50"
                      }`}
                      style={
                        form.urgency === u.value
                          ? ({
                              borderColor: u.color,
                              "--tw-ring-color": u.color,
                            } as React.CSSProperties)
                          : undefined
                      }
                    >
                      <span
                        className="text-sm font-semibold"
                        style={{ color: u.color }}
                      >
                        {u.label}
                      </span>
                      <p className="mt-0.5 text-xs text-gray-500">{u.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Symptoms */}
                <div className="sm:col-span-2">
                  <Label htmlFor="symptoms">
                    Describe symptoms or concerns
                  </Label>
                  <textarea
                    id="symptoms"
                    rows={3}
                    placeholder="e.g. Limping on front-left leg since yesterday, not eating…"
                    value={form.symptoms}
                    onChange={(e) => set("symptoms")(e.target.value)}
                    className={`${inputClasses} resize-none`}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>

                {/* Vaccination status */}
                <div>
                  <Label htmlFor="vaccinationStatus">Vaccination status</Label>
                  <select
                    id="vaccinationStatus"
                    value={form.vaccinationStatus}
                    onChange={(e) => set("vaccinationStatus")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select…</option>
                    {VACCINATION_STATUS.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Allergies */}
                <div>
                  <Label htmlFor="allergies">Known allergies</Label>
                  <input
                    id="allergies"
                    type="text"
                    placeholder="e.g. Penicillin, chicken protein"
                    value={form.allergies}
                    onChange={(e) => set("allergies")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>

                {/* Current medications */}
                <div>
                  <Label htmlFor="currentMedications">
                    Current medications
                  </Label>
                  <input
                    id="currentMedications"
                    type="text"
                    placeholder="e.g. Drontal, Frontline"
                    value={form.currentMedications}
                    onChange={(e) => set("currentMedications")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>

                {/* Previous vet history */}
                <div>
                  <Label htmlFor="previousVetHistory">
                    Previous vet / clinic
                  </Label>
                  <input
                    id="previousVetHistory"
                    type="text"
                    placeholder="e.g. Riverside Vet, Kilimani"
                    value={form.previousVetHistory}
                    onChange={(e) => set("previousVetHistory")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* ─────────────────────────────────────────────
                STEP 4 — Preferred schedule
            ───────────────────────────────────────────── */}
            <section>
              <SectionHeading
                icon={FaClock}
                step={4}
                title="Preferred schedule"
                subtitle="Pick your ideal date and time — we'll confirm availability."
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Preferred date */}
                <div>
                  <Label htmlFor="preferredDate" required>
                    Preferred date
                  </Label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={today}
                    required
                    value={form.preferredDate}
                    onChange={(e) => set("preferredDate")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>

                {/* Preferred time */}
                <div>
                  <Label htmlFor="preferredTime" required>
                    Preferred time
                  </Label>
                  <select
                    id="preferredTime"
                    required
                    value={form.preferredTime}
                    onChange={(e) => set("preferredTime")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select time…</option>
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Alternate date */}
                <div>
                  <Label htmlFor="alternateDate">Alternate date</Label>
                  <input
                    id="alternateDate"
                    type="date"
                    min={today}
                    value={form.alternateDate}
                    onChange={(e) => set("alternateDate")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>

                {/* Alternate time */}
                <div>
                  <Label htmlFor="alternateTime">Alternate time</Label>
                  <select
                    id="alternateTime"
                    value={form.alternateTime}
                    onChange={(e) => set("alternateTime")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select time…</option>
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred vet */}
                <div className="sm:col-span-2">
                  <Label htmlFor="preferredVet">Preferred veterinarian</Label>
                  <select
                    id="preferredVet"
                    value={form.preferredVet}
                    onChange={(e) => set("preferredVet")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select…</option>
                    {PREFERRED_VETS.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* ─────────────────────────────────────────────
                STEP 5 — Additional info
            ───────────────────────────────────────────── */}
            <section>
              <SectionHeading
                icon={FaInfoCircle}
                step={5}
                title="Additional information"
                subtitle="Anything else that helps us prepare for the visit."
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="specialNeeds">
                    Special needs or behavioural notes
                  </Label>
                  <textarea
                    id="specialNeeds"
                    rows={2}
                    placeholder="e.g. My dog is anxious around other dogs, needs muzzle for injections…"
                    value={form.specialNeeds}
                    onChange={(e) => set("specialNeeds")(e.target.value)}
                    className={`${inputClasses} resize-none`}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="howHeard">How did you hear about us?</Label>
                  <select
                    id="howHeard"
                    value={form.howHeard}
                    onChange={(e) => set("howHeard")(e.target.value)}
                    className={inputClasses}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  >
                    <option value="">Select…</option>
                    {HOW_HEARD.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <Label htmlFor="additionalNotes">Additional notes</Label>
                  <textarea
                    id="additionalNotes"
                    rows={2}
                    placeholder="Any other details…"
                    value={form.additionalNotes}
                    onChange={(e) => set("additionalNotes")(e.target.value)}
                    className={`${inputClasses} resize-none`}
                    style={
                      { "--tw-ring-color": C.green } as React.CSSProperties
                    }
                  />
                </div>
              </div>

              {/* Consent */}
              <div
                className="mt-6 space-y-3 rounded-xl p-5"
                style={{ backgroundColor: C.cream }}
              >
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consentData}
                    onChange={(e) =>
                      set("consentData")(e.target.checked as unknown as boolean)
                    }
                    className="mt-0.5 h-4 w-4 rounded border-gray-300"
                    style={{ accentColor: C.green }}
                  />
                  <span className="text-sm text-gray-600">
                    I consent to The Animal Doctor Vet Clinic storing my data to
                    manage this appointment and contact me regarding my pet's
                    care. <span style={{ color: C.green }}>*</span>
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consentSms}
                    onChange={(e) =>
                      set("consentSms")(e.target.checked as unknown as boolean)
                    }
                    className="mt-0.5 h-4 w-4 rounded border-gray-300"
                    style={{ accentColor: C.green }}
                  />
                  <span className="text-sm text-gray-600">
                    Send me SMS / WhatsApp reminders for upcoming appointments
                    and vaccination schedules.
                  </span>
                </label>
              </div>

              {/* Submit */}
              <button
                type="button"
                onClick={handleSubmit}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold text-white shadow-lg transition-opacity duration-200 hover:opacity-90 sm:w-auto sm:px-10"
                style={{ backgroundColor: C.green }}
              >
                <FaCalendarAlt className="h-4 w-4" />
                Request appointment
                <FaChevronRight className="h-3 w-3 ml-1" />
              </button>

              <p className="mt-3 text-xs text-gray-400">
                We'll confirm your appointment via email or SMS within 2 hours
                during business hours.
              </p>
            </section>
          </div>

          {/* ── Sidebar ── */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Booking summary card */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold" style={{ color: C.navy }}>
                  Booking summary
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Pet</dt>
                    <dd className="font-medium" style={{ color: C.navy }}>
                      {form.petName || "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Species</dt>
                    <dd className="font-medium" style={{ color: C.navy }}>
                      {form.species || "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Breed</dt>
                    <dd className="font-medium" style={{ color: C.navy }}>
                      {form.breed || "—"}
                    </dd>
                  </div>
                  <hr className="border-gray-100" />
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Visit type</dt>
                    <dd className="font-medium" style={{ color: C.navy }}>
                      {VISIT_TYPES.find((v) => v.value === form.visitType)
                        ?.label || "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Urgency</dt>
                    <dd
                      className="font-medium"
                      style={{
                        color:
                          URGENCY_LEVELS.find((u) => u.value === form.urgency)
                            ?.color ?? C.navy,
                      }}
                    >
                      {URGENCY_LEVELS.find((u) => u.value === form.urgency)
                        ?.label || "—"}
                    </dd>
                  </div>
                  <hr className="border-gray-100" />
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Date</dt>
                    <dd className="font-medium" style={{ color: C.navy }}>
                      {form.preferredDate || "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Time</dt>
                    <dd className="font-medium" style={{ color: C.navy }}>
                      {form.preferredTime || "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Vet</dt>
                    <dd className="font-medium" style={{ color: C.navy }}>
                      {form.preferredVet || "No preference"}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Clinic info card */}
              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: C.cream }}
              >
                <h3 className="text-sm font-bold" style={{ color: C.navy }}>
                  Clinic hours
                </h3>
                <dl className="mt-3 space-y-1.5 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <dt>Mon – Fri</dt>
                    <dd className="font-medium" style={{ color: C.greenDark }}>
                      8:00 AM – 6:00 PM
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Saturday</dt>
                    <dd className="font-medium" style={{ color: C.greenDark }}>
                      9:00 AM – 4:00 PM
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Sunday</dt>
                    <dd className="font-medium" style={{ color: C.greenDark }}>
                      Emergencies only
                    </dd>
                  </div>
                </dl>
                <hr className="my-4 border-gray-200/50" />
                <div className="flex items-center gap-2 text-sm">
                  <FaPhone className="h-3 w-3" style={{ color: C.green }} />
                  <Link
                    href="tel:+254700000000"
                    className="font-semibold"
                    style={{ color: C.green }}
                  >
                    +254 700 000 000
                  </Link>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  24/7 for emergencies
                </p>
              </div>

              {/* What to bring */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold" style={{ color: C.navy }}>
                  What to bring
                </h3>
                <ul className="mt-3 space-y-2">
                  {[
                    "Previous vaccination records",
                    "Any medications your pet is taking",
                    "A recent stool sample (if requested)",
                    "Your pet in a carrier or on a leash",
                    "A list of questions for the vet",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <FaCheck
                        className="mt-0.5 h-3 w-3 shrink-0"
                        style={{ color: C.green }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
