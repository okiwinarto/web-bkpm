import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan ketentuan penggunaan situs informasi dan layanan pra-reservasi Klinik Utama BKPM (bkpm.my.id).",
};

export default function TermsPage() {
  return (
    <div className="bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-[880px] px-6 md:px-10">
        <div className="border-b border-olive/15 pb-8">
          <h1 className="font-display text-3xl font-normal text-olive sm:text-4xl">
            Syarat & Ketentuan Layanan
          </h1>
          <p className="mt-3 text-sm text-sage">
            Berlaku efektif: 18 Desember 2026 · {CLINIC_INFO.brandFull}
          </p>
        </div>

        <div className="mt-10 space-y-8 text-base leading-[1.8] text-ink/90">
          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              1. Ruang Lingkup Informasi Situs
            </h2>
            <p className="mt-3 max-w-[68ch]">
              Seluruh artikel edukasi, rincian layanan, dan panduan persiapan pemeriksaan di situs bkpm.my.id disediakan sebagai informasi umum bagi masyarakat dan tidak menggantikan diagnosis langsung dokter spesialis paru.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              2. Ketentuan Pra-Reservasi Online
            </h2>
            <p className="mt-3 max-w-[68ch]">
              Kode booking yang diterbitkan melalui halaman reservasi merupakan bukti pra-pendaftaran antrean. Pasien tetap perlu melakukan verifikasi berkas (KTP, Kartu BPJS Kesehatan, dan surat rujukan FKTP aktif untuk jalur BPJS) di meja Atrium Registrasi paling lambat 20 menit sebelum sesi praktik yang dipilih.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              3. Perubahan Jadwal Dokter
            </h2>
            <p className="mt-3 max-w-[68ch]">
              Dalam kondisi darurat medis atau tugas konsultan mendadak, jadwal dokter dapat mengalami penyesuaian. Tim admisi akan menghubungi pasien melalui nomor WhatsApp terdaftar untuk penjadwalan ulang atau pengalihan ke dokter spesialis paru pengganti.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              4. Keadaan Gawat Darurat Napas
            </h2>
            <p className="mt-3 max-w-[68ch]">
              Pengunjung yang mengalami sesak napas berat mendadak, penurunan kesadaran, atau batuk darah masif dilarang menunggu antrean reguler online dan wajib langsung menuju Instalasi Gawat Darurat rumah sakit terdekat atau menghubungi nomor darurat klinik di{" "}
              <span className="tabular-nums font-medium">
                {CLINIC_INFO.emergencyLine}
              </span>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-olive/15 pt-8">
          <Link
            href="/reservasi"
            className="text-xs font-semibold tracking-[0.12em] text-olive uppercase underline hover:text-ink"
          >
            Lanjut ke Halaman Reservasi
          </Link>
        </div>
      </div>
    </div>
  );
}
