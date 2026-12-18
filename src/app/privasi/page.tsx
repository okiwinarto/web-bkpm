import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi dan pelindungan data pribadi pasien pada portal layanan Klinik Utama BKPM (bkpm.my.id) selaras dengan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-[880px] px-6 md:px-10">
        <div className="border-b border-olive/15 pb-8">
          <h1 className="font-display text-3xl font-normal text-olive sm:text-4xl">
            Kebijakan Privasi
          </h1>
          <p className="mt-3 text-sm text-sage">
            Terakhir diperbarui: 18 Desember 2026 · Berlaku pada domain bkpm.my.id
          </p>
        </div>

        <div className="mt-10 space-y-8 text-base leading-[1.8] text-ink/90">
          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              1. Komitmen Pelindungan Data Pasien
            </h2>
            <p className="mt-3 max-w-[68ch]">
              {CLINIC_INFO.brandFull} ({CLINIC_INFO.brandSubtitle}) menghormati kerahasiaan identitas dan riwayat kesehatan setiap pengunjung sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) serta ketentuan kerahasiaan rekam medis fasilitas pelayanan kesehatan di Indonesia.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              2. Data yang Dikumpulkan melalui Situs Web
            </h2>
            <p className="mt-3 max-w-[68ch]">
              Melalui formulir pra-reservasi daring dan buletin edukasi pada situs ini, kami hanya meminta informasi minimum yang dibutuhkan untuk koordinasi kedatangan: nama lengkap, nomor WhatsApp/telepon, pilihan layanan dan dokter, nomor kartu BPJS Kesehatan (opsional saat pendaftaran awal), catatan keluhan singkat, serta alamat email untuk pelanggan buletin.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              3. Tujuan Penggunaan & Keamanan Transmisi
            </h2>
            <p className="mt-3 max-w-[68ch]">
              Data digunakan semata-mata untuk penjadwalan antrean poliklinik, verifikasi kesiapan rujukan BPJS atau layanan umum, dan pengiriman informasi edukasi kesehatan paru bagi pengguna yang menyatakan persetujuan. Lalu lintas jaringan menuju bkpm.my.id dilindungi enkripsi TLS melalui infrastruktur Cloudflare Tunnel.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-medium text-olive">
              4. Hak Pemilik Data & Kontak Permintaan Penghapusan
            </h2>
            <p className="mt-3 max-w-[68ch]">
              Anda berhak meminta konfirmasi, pembaruan, atau penghapusan data pendaftaran pra-reservasi maupun berhenti berlangganan buletin kapan saja dengan menghubungi petugas informasi kami di{" "}
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="font-medium text-olive underline"
              >
                {CLINIC_INFO.email}
              </a>{" "}
              atau melalui telepon admisi{" "}
              <span className="tabular-nums font-medium">
                {CLINIC_INFO.phoneDisplay}
              </span>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-olive/15 pt-8">
          <Link
            href="/"
            className="text-xs font-semibold tracking-[0.12em] text-olive uppercase underline hover:text-ink"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
