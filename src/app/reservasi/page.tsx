import type { Metadata } from "next";
import Link from "next/link";
import { ReservationForm } from "@/components/booking/ReservationForm";
import { CLINIC_INFO } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { CLINIC_SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Reservasi Janji Temu",
  description:
    "Pendaftaran pra-reservasi online Klinik Utama BKPM untuk pasien BPJS Kesehatan maupun pasien umum. Pilih dokter spesialis paru, tanggal, dan sesi kunjungan.",
};

function getTodayIsoJakarta(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export default async function ReservationPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await props.searchParams;
  const rawPoli = typeof query.poli === "string" ? query.poli : undefined;
  const rawDokter = typeof query.dokter === "string" ? query.dokter : undefined;
  const rawJenis = typeof query.jenis === "string" ? query.jenis : undefined;
  const rawSesi = typeof query.sesi === "string" ? query.sesi : undefined;

  const validPoli = CLINIC_SERVICES.some((s) => s.slug === rawPoli)
    ? rawPoli
    : CLINIC_SERVICES[0].slug;

  const validDokter = DOCTORS.some((d) => d.id === rawDokter)
    ? rawDokter
    : "any";

  const validJenis: "bpjs" | "umum" = rawJenis === "umum" ? "umum" : "bpjs";
  const validSesi: "Pagi" | "Siang" | "Sore" =
    rawSesi === "Siang" || rawSesi === "Sore" ? rawSesi : "Pagi";

  return (
    <div className="bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Kolom Panduan Singkat */}
          <div className="lg:col-span-4">
            <h1 className="font-display text-3xl leading-[1.2] font-normal text-olive md:text-4xl">
              Reservasi Janji Pemeriksaan
            </h1>
            <p className="mt-4 text-base leading-[1.75] text-ink/85">
              Daftarkan rencana kedatangan Anda secara daring untuk mempercepat verifikasi di Atrium Registrasi dan meminimalkan waktu tunggu di poliklinik.
            </p>

            <div className="mt-8 bg-olive p-7 text-white">
              <h2 className="font-display text-sm font-medium tracking-[0.12em] text-white uppercase">
                KETENTUAN KEDATANGAN
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-olive-tint">
                <li>
                  Hadir 20 menit sebelum sesi dimulai untuk skrining awal tanda vital dan saturasi oksigen.
                </li>
                <li>
                  Pasien BPJS Kesehatan wajib membawa surat rujukan aktif FKTP atau surat kontrol resmi.
                </li>
                <li>
                  Pasien dengan gejala batuk demam disarankan mengenakan masker medis sejak memasuki area klinik.
                </li>
              </ul>

              <div className="mt-6 border-t border-white/25 pt-5 text-xs text-olive-tint">
                <p className="font-semibold text-white">Layanan Bantuan Admisi</p>
                <p className="tabular-nums mt-1">{CLINIC_INFO.phoneDisplay}</p>
                <p className="mt-1">{CLINIC_INFO.email}</p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/jadwal-dokter"
                className="text-xs font-semibold tracking-[0.12em] text-olive underline uppercase hover:text-ink"
              >
                Periksa Jadwal Dokter Terlebih Dahulu
              </Link>
            </div>
          </div>

          {/* Kolom Formulir Reservasi */}
          <div className="lg:col-span-8">
            <ReservationForm
              initialPatientType={validJenis}
              initialServiceSlug={validPoli}
              initialDoctorId={validDokter}
              initialSession={validSesi}
              defaultDate={getTodayIsoJakarta()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
