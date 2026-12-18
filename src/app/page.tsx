import { ClinicZoneMapSection } from "@/components/sections/ClinicZoneMapSection";
import { ConnectNewsletterBlock } from "@/components/sections/ConnectNewsletterBlock";
import { DoctorsGallerySection } from "@/components/sections/DoctorsGallerySection";
import { DoctorScheduleWidget } from "@/components/sections/DoctorScheduleWidget";
import { EditorialSplits } from "@/components/sections/EditorialSplits";
import { EducationPreviewSection } from "@/components/sections/EducationPreviewSection";
import { HeroTriptych } from "@/components/sections/HeroTriptych";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { OliveGridBlock } from "@/components/sections/OliveGridBlock";
import { PartnersMetricsSection } from "@/components/sections/PartnersMetricsSection";
import { PatientJourneyStages } from "@/components/sections/PatientJourneyStages";
import { PhotoBreather } from "@/components/sections/PhotoBreather";
import { ValuesBlock } from "@/components/sections/ValuesBlock";
import { CLINIC_INFO } from "@/data/clinic";
import { FEATURED_SERVICES, SUPPORT_SERVICES } from "@/data/services";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: CLINIC_INFO.brandFull,
    alternateName: CLINIC_INFO.brandSubtitle,
    url: CLINIC_INFO.siteUrl,
    telephone: CLINIC_INFO.phoneDisplay,
    email: CLINIC_INFO.email,
    medicalSpecialty: "Pulmonary",
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_INFO.address.street,
      addressLocality: CLINIC_INFO.address.city,
      addressRegion: CLINIC_INFO.address.province,
      postalCode: CLINIC_INFO.address.postalCode,
      addressCountry: "ID",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero Triptych */}
      <HeroTriptych />

      {/* 2. Manifesto & Emblem */}
      <ManifestoSection />

      {/* 3–5. Keyakinan Klinis, Fokus Pasien, Visi & Misi */}
      <EditorialSplits />

      {/* 6. Layanan Unggulan (#485542 Grid 3×2) */}
      <OliveGridBlock
        id="layanan"
        heading="Layanan Unggulan Klinik BKPM"
        leadStatement="Klinik Utama BKPM menyediakan enam layanan inti spesialis kesehatan paru — mulai dari konsultasi poliklinik hingga pemulihan saluran napas berkelanjutan."
        services={FEATURED_SERVICES}
        footerLinkHref="/layanan"
        footerLinkLabel="Semua Layanan"
      />

      {/* 7. Atmospheric Breather 1 */}
      <PhotoBreather
        src="/images/breather-corridor.jpg"
        alt="Koridor arsitektur Klinik Utama BKPM berventilasi alami dan batu travertine"
        caption="Zonasi udara bersih dengan pencahayaan alami di sepanjang koridor poliklinik"
      />

      {/* 8. Alur Pelayanan 01–09 (Toggle BPJS | Umum) */}
      <PatientJourneyStages />

      {/* 9. Jadwal Praktik Dokter Interaktif */}
      <DoctorScheduleWidget />

      {/* 10. Penunjang Diagnostik (#485542 Grid 3×2) */}
      <OliveGridBlock
        id="penunjang"
        heading="Penunjang Diagnostik Terpadu"
        leadStatement="Didukung unit radiologi digital dosis rendah, laboratorium TCM molekuler, fisioterapi napas, dan farmasi respirasi di satu kompleks terintegrasi."
        services={SUPPORT_SERVICES}
        footerLinkHref="/reservasi"
        footerLinkLabel="Jadwalkan Pemeriksaan"
      />

      {/* 11. Atmospheric Breather 2 */}
      <PhotoBreather
        src="/images/breather-lab.jpg"
        alt="Meja laboratorium diagnostik respirasi dengan instrumen kaca presisi"
        caption="Laboratorium diagnostik berstandar biosafety dengan pembacaan cepat di hari yang sama"
      />

      {/* 12–13. Akreditasi & Komitmen Metrik */}
      <PartnersMetricsSection />

      {/* 14. Tim Dokter Spesialis Paru (B&W Portrait Gallery + Modal Profil) */}
      <DoctorsGallerySection />

      {/* 15. Denah Zona & Lokasi Klinik */}
      <ClinicZoneMapSection />

      {/* 16. Pratinjau Edukasi Kesehatan Paru */}
      <EducationPreviewSection />

      {/* 17. Nilai Klinik & Pendampingan Masyarakat */}
      <ValuesBlock />

      {/* 18. Blok Penutup Kontak & Buletin */}
      <ConnectNewsletterBlock />
    </>
  );
}
