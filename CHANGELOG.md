# Changelog

Semua perubahan penting pada proyek web **Klinik Utama BKPM (`bkpm.my.id`)** dicatat dalam file ini menggunakan format [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-18

### Added
- **Arsitektur Next.js 16.5 + React 19.3 + Tailwind CSS v4.3:** Inisialisasi proyek dengan TypeScript strict, `next/font/google` (`Montserrat` & `Plus Jakarta Sans`), token warna `@theme` di `src/app/globals.css`, serta `output: "standalone"` untuk Docker.
- **Beranda Editorial (`src/app/page.tsx`):** Mengadaptasi dan meningkatkan struktur `bwbhospitalitycompany.com` menjadi 18 section klinik paru: Hero Triptych, Manifesto + Emblem SVG berputar halus, Split Keyakinan/Fokus/Visi/Misi, Grid Layanan & Penunjang `#485542`, Breather Foto Arsitektur, Matriks Alur `01–09` (BPJS/Umum), Jadwal Dokter Interaktif, Pita Akreditasi & Metrik, Galeri Potret Monokrom Dokter + modal profil, Denah Interaktif 6 Zona Klinik, Edukasi Paru, Nilai Klinik `01–05`, dan Blok Kontak + Buletin.
- **Halaman Sekunder & API Tervalidasi:**
  - `/layanan` dan `/layanan/[slug]` (12 halaman statis layanan & penunjang).
  - `/jadwal-dokter` (pencarian, filter poli, dan filter hari).
  - `/reservasi` + `POST /api/appointments` (validasi Zod v4, honeypot, rate limiting per IP, penerbitan kode booking, dan URL konfirmasi WhatsApp).
  - `POST /api/newsletter` (pendaftaran buletin tervalidasi dengan persetujuan privasi).
  - `GET /api/health` untuk healthcheck Docker & Cloudflare Tunnel.
  - `/edukasi`, `/edukasi/[slug]`, `/privasi`, `/syarat-ketentuan`, `sitemap.ts`, `robots.ts`, dan `not-found.tsx`.
- **Aset Visual Khusus (`public/images/`):** 14 foto arsitektural, still-life klinis, dan potret dokter monokrom beresolusi tinggi plus komponen ilustrasi garis SVG (`src/components/icons/EditorialLineArt.tsx`).
- **Kesiapan Produksi Ubuntu Docker + `cloudflared`:** `Dockerfile` multi-stage (`node:24-slim` non-root), `docker-compose.yml` (port `127.0.0.1:3000` + profile opsional `cloudflared`), `.dockerignore`, `.env.example`, dan `docs/DEPLOYMENT-DOCKER-UBUNTU.md`.

### Security
- Menambahkan header keamanan HTTP (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) dan menonaktifkan `X-Powered-By` di `next.config.ts`.
- Menerapkan batas ukuran payload, validasi skema ketat, bidang *honeypot* anti-bot, dan pembatas laju permintaan (*rate limiter* membaca header `cf-connecting-ip`) pada seluruh endpoint API formulir.
- Mengonfigurasi kontainer Docker agar berjalan sebagai pengguna non-root (`node`) dan mengikat port hanya pada antarmuka `127.0.0.1` untuk akses aman melalui Cloudflare Tunnel.
