import type { Metadata } from "next";

import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: {
    default: "The Animal Doctor Vet Clinic | Nairobi, Kenya",
    template: "%s | The Animal Doctor Vet Clinic",
  },
  icons: {
    icon: "/animal-doctor-logo.png",
  },
  description:
    "The Animal Doctor Vet Clinic — Nairobi's trusted veterinary centre offering general checkups, vaccinations, surgery, grooming, emergency care, and nutrition plans for pets and livestock across Kenya.",
  keywords: [
    "vet clinic Nairobi",
    "veterinary Kenya",
    "animal doctor Nairobi",
    "pet clinic Kenya",
    "dog vet Nairobi",
    "cat vet Kenya",
    "livestock vet Kenya",
    "emergency vet Nairobi",
    "pet vaccination Kenya",
    "animal surgery Nairobi",
  ],
  authors: [{ name: "The Animal Doctor Vet Clinic" }],
  creator: "The Animal Doctor Vet Clinic",
  publisher: "The Animal Doctor Vet Clinic",
  metadataBase: new URL("https://www.theanimaldoctor.co.ke"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://www.theanimaldoctor.co.ke",
    siteName: "The Animal Doctor Vet Clinic",
    title: "The Animal Doctor Vet Clinic | Nairobi, Kenya",
    description:
      "Compassionate, professional veterinary care for pets and livestock across Kenya. Book an appointment today.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Animal Doctor Vet Clinic — Nairobi, Kenya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Animal Doctor Vet Clinic | Nairobi, Kenya",
    description:
      "Compassionate, professional veterinary care for pets and livestock across Kenya.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
