import type { Metadata } from "next";
import Link from "next/link";
import { DoctorScheduleWidget } from "@/components/sections/DoctorScheduleWidget";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Jadwal Praktik Dokter Spesialis Paru",
  description:
    "Jadwal lengkap praktik dokter spesialis paru (Sp.P) di Klinik Utama BKPM untuk sesi pagi, siang, dan sore bagi pasien BPJS Kesehatan maupun umum.",
};

export default function DoctorSchedulePage() {
  return (
    <div className="bg-canvas pt-20 pb-20">
      <div className="mx-auto max-w-[1360px] px-6 pt-12 md:px-10">
        <div className="bg-olive p-8 text-white sm:p-12">
          <h1 className="font-display text-3xl leading-[1.2] font-normal text-white sm:text-4xl">
            Jadwal Dokter Spesialis Paru
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-[1.75] text-olive-tint">
            Jadwal praktik berlangsung Senin hingga Sabtu. Untuk memastikan ketersediaan kuota sesi konsultasi maupun pemeriksaan penunjang hari yang sama, lakukan pra-reservasi sebelum kedatangan.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-olive-tint">
            {CLINIC_INFO.hours.map((item) => (
              <span key={item.label} className="tabular-nums">
                <strong className="text-white">{item.label}:</strong> {item.value}
              </span>
            ))}
            <Link
              href="/reservasi"
              className="ml-auto bg-white px-5 py-2.5 font-semibold tracking-[0.12em] text-olive uppercase hover:bg-olive-tint"
            >
              Buat Janji
            </Link>
          </div>
        </div>
      </div>

      <DoctorScheduleWidget
        id="direktori-jadwal"
        enableSearch
        heading="Cari & Saring Jadwal Praktik"
      />
    </div>
  );
}
