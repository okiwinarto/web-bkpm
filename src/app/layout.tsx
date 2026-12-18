import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CLINIC_INFO } from "@/data/clinic";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC_INFO.siteUrl),
  title: {
    default: "Klinik Utama BKPM — Pusat Layanan Kesehatan Paru & Pernapasan",
    template: "%s | Klinik Utama BKPM",
  },
  description:
    "Klinik Utama / Balai Kesehatan Paru Masyarakat (BKPM). Layanan spesialis paru, skrining TBC molekuler TCM, tata laksana Asma & PPOK, spirometri, serta jadwal dokter BPJS & Umum.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Klinik Utama BKPM",
    title: "Klinik Utama BKPM — Pusat Layanan Kesehatan Paru & Pernapasan",
    description:
      "Menghadirkan diagnosis paru presisi, klinik TBC terpadu, tata laksana asma/PPOK, dan reservasi janji temu dokter spesialis paru.",
    url: CLINIC_INFO.siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${montserrat.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-canvas font-body text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-olive focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langsung ke konten utama
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
