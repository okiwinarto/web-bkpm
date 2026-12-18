# Spesifikasi Desain & Arsitektur: Web Klinik Utama BKPM (`bkpm.my.id`)

**Tanggal:** 18 Desember 2026  
**Target Domain:** `https://bkpm.my.id` (Ubuntu Docker + `cloudflared` / Cloudflare Zero Trust)

## 1. Tujuan & Masalah yang Diselesaikan
Membangun portal web resmi untuk **Klinik Utama / Balai Kesehatan Paru Masyarakat (BKPM)** dengan estetika editorial berwibawa seperti `bwbhospitalitycompany.com`, sekaligus meningkatkan utilitas pasien nyata: pencarian jadwal dokter `Sp.P`, alur pelayanan BPJS Kesehatan vs Umum (`01–09`), informasi layanan paru & penunjang, pra-reservasi online tervalidasi, serta edukasi paru.

## 2. Keputusan Teknis & Pendekatan yang Dipertimbangkan
1. **Next.js 16.5 (App Router) + React 19.3 + Tailwind CSS v4.3 (Dipilih):** Memberikan SSR/SSG berkecepatan tinggi, dukungan penuh API Routes untuk pra-reservasi & healthcheck tervalidasi, kemudahan bundel `output: "standalone"` untuk container Docker di Ubuntu, dan jalur mudah bila di masa depan terhubung ke database/SIMRS.
2. **Astro 7.5 + Static Output (Tidak dipilih):** Sangat ringan untuk situs profil statis, namun kurang fleksibel untuk API tervalidasi dinamis dan evolusi fitur reservasi/integrasi backend tanpa runtime terpisah.
3. **Next.js 15 LTS (Tidak dipilih):** Versi stabil sebelumnya, sementara Next.js 16.5 membawa perbaikan performa dan kompatibel penuh dengan Node 24 LTS.

## 3. Arsitektur Data Terpusat & API
- **Data (`src/data/`):** `clinic.ts`, `services.ts`, `journey.ts`, `doctors.ts`, `articles.ts` dipisah sebagai konfigurasi terstruktur agar mudah diganti dengan profil resmi cabang BKPM.
- **API Routes (`src/app/api/`):**
  - `GET /api/health` — status server untuk Docker `HEALTHCHECK` & monitoring.
  - `POST /api/appointments` — validasi Zod v4, batas payload 16 KB, *honeypot*, *rate-limit* 5 permintaan / 10 menit per IP (`cf-connecting-ip`), menerbitkan kode booking unik dan tautan WhatsApp.
  - `POST /api/newsletter` — validasi email & persetujuan privasi, batas payload 4 KB, *honeypot*, *rate-limit*.

## 4. Non-Goals (Batas Cakupan Fase `v1.0.0`)
- Belum mencakup integrasi database relasional permanen, autentikasi pasien, maupun *bridging* langsung BPJS VClaim/Antrean Online (tersedia sebagai tahap lanjutan pada arsitektur Next.js App Router yang sama).
