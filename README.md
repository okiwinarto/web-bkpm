# Klinik Utama BKPM (`bkpm.my.id`)

Platform web resmi **Klinik Utama / Balai Kesehatan Paru Masyarakat (BKPM)** yang dibangun dengan estetika editorial tenang dan presisi klinis — mengadopsi sekaligus meningkatkan struktur referensi visual `bwbhospitalitycompany.com` untuk kebutuhan layanan kesehatan paru di Indonesia.

---

## Tech Stack Utama
- **Framework:** Next.js `16.5.x` (App Router, `output: "standalone"`)
- **UI & Runtime:** React `19.3.x`, TypeScript `6.0.x` (strict)
- **Styling:** Tailwind CSS `v4.3.x` (`@tailwindcss/postcss`, CSS-first `@theme`)
- **Animasi & Aksesibilitas:** Motion `15.x` (`motion/react` + `MotionConfig reducedMotion="user"`)
- **Validasi & Ikon:** Zod `4.x`, Lucide React, Sharp

---

## Fitur Utama
- **Beranda Editorial 18-Section:** Hero Triptych dengan rotasi frase yang stabil, Manifesto & Emblem SVG BKPM, Keyakinan Klinis `01–03`, Visi & Misi, Grid Layanan Unggulan & Penunjang Diagnostik (`01–06`), Alur Pelayanan `01–09` dengan toggle **BPJS Kesehatan / Pasien Umum**, Jadwal Dokter interaktif, Potret Monokrom Tim Dokter + modal detail, Denah Interaktif 6 Zona Klinik, Pratinjau Edukasi Paru, Nilai Klinik `01–05`, dan Blok Kontak + Buletin.
- **Halaman Layanan Lengkap (`/layanan`, `/layanan/[slug]`):** Detail prosedur, durasi, persiapan kunjungan, cakupan BPJS/Umum, dan tautan dokter terkait.
- **Jadwal Praktik Dokter (`/jadwal-dokter`):** Pencarian nama dokter/poli serta filter hari (Senin–Sabtu) & jenis layanan.
- **Pra-Reservasi Online (`/reservasi`):** Validasi klien & server (Zod v4), *honeypot* anti-bot, pembatasan laju (*rate limit*) per IP, menerbitkan kode booking unik + tautan konfirmasi langsung ke WhatsApp resmi.
- **Edukasi Kesehatan Paru (`/edukasi`, `/edukasi/[slug]`):** Artikel kesehatan respirasi dalam ukuran baca `66ch` yang nyaman.
- **Halaman Legal Lengkap (`/privasi`, `/syarat-ketentuan`):** Disusun selaras ketentuan UU PDP di Indonesia (tidak ada link 404).
- **Siap Produksi Ubuntu + Docker + Cloudflare Zero Trust:** Multi-stage `Dockerfile` (`node:24-slim` non-root), `docker-compose.yml` dengan port binding `127.0.0.1:3000`, endpoint `/api/health`, serta dukungan `cloudflared` tunnel.

---

## Menjalankan Secara Lokal

1. Salin file contoh konfigurasi:
   ```bash
   cp .env.example .env.local
   ```
2. Pasang dependensi dan jalankan server pengembangan:
   ```bash
   npm install
   npm run dev
   ```
3. Buka [http://localhost:3000](http://localhost:3000) di browser.

### Pemeriksaan Kualitas
```bash
npm run typecheck
npm run lint
npm run build
npm audit --omit=dev
```

---

## Menyesuaikan Data Resmi Klinik (`src/data/`)

Seluruh konten profil, cabang, kontak, dan data contoh terpusat di folder `src/data/` agar mudah diperbarui tanpa mengubah kode komponen UI:
- `src/data/clinic.ts` — Nama cabang, alamat, jam layanan, metrik komitmen, akreditasi, dan 6 zona klinik *(berisi data contoh realistis untuk flagship BKPM — ubah sesuai cabang resmi Anda)*.
- `src/data/doctors.ts` — Profil dokter `Sp.P`, nomor STR contoh, dan jadwal praktik Senin–Sabtu.
- `src/data/services.ts` — 6 poliklinik unggulan dan 6 unit penunjang diagnostik.
- `src/data/journey.ts` — Langkah alur pelayanan `01–09` untuk BPJS Kesehatan & Pasien Umum.
- `src/data/articles.ts` — Artikel edukasi kesehatan paru.

---

## Deployment Ubuntu + Docker + `cloudflared`

Lihat panduan langkah demi langkah lengkap di [`docs/DEPLOYMENT-DOCKER-UBUNTU.md`](docs/DEPLOYMENT-DOCKER-UBUNTU.md) untuk deployment di `https://bkpm.my.id`.

> **Catatan Keamanan:** Jangan pernah meng-*commit* file `.env`, `.env.local`, atau `CLOUDFLARE_TUNNEL_TOKEN` ke repositori Git.
