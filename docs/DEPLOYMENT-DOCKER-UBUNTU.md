# Panduan Deployment Ubuntu Server (Docker + `cloudflared` / Cloudflare Zero Trust)

Panduan ini menyiapkan aplikasi web **Klinik Utama BKPM** di Ubuntu Server pribadi untuk melayani domain **`https://bkpm.my.id`** melalui **Cloudflare Tunnel (`cloudflared`)** dan **Cloudflare Zero Trust**, tanpa perlu membuka port HTTP/HTTPS (`80`/`443`/`3000`) ke internet publik di firewall server.

---

## Prasyarat di Ubuntu Server
1. Ubuntu 22.04 LTS / 24.04 LTS dengan **Docker Engine** dan **Docker Compose v2** (`docker compose version`).
2. Domain `bkpm.my.id` sudah aktif menggunakan nameserver Cloudflare.
3. Akses **Cloudflare Zero Trust Dashboard** (`one.dash.cloudflare.com`).

---

## Langkah 1: Siapkan Variabel Lingkungan di Server
Clone repositori ini ke server Ubuntu (misalnya di `/opt/klinik-bkpm`), lalu buat file `.env` dari contoh:

```bash
cd /opt/klinik-bkpm
cp .env.example .env
nano .env
```

Isi variabel pada `.env`:
```env
NEXT_PUBLIC_SITE_URL=https://bkpm.my.id
NEXT_PUBLIC_WHATSAPP_NUMBER=628112345678
NEXT_PUBLIC_CLINIC_PHONE=(024) 841-2090
APP_PORT=3000
CLOUDFLARE_TUNNEL_TOKEN=ISI_TOKEN_TUNNEL_DARI_CLOUDFLARE_ZERO_TRUST
```

> **Peringatan Keamanan:** Pastikan izin file `.env` ketat (`chmod 600 .env`) dan jangan pernah menyalin token tunnel ke Git atau log terminal yang dibagikan.

---

## Langkah 2: Pilih Pola Menjalankan `cloudflared`

Tersedia **dua opsi aman** sesuai kondisi server Anda:

### Opsi A — `cloudflared` Sudah Berjalan sebagai Service di Host Ubuntu (Direkomendasikan jika Anda sudah punya tunnel aktif di server)
Pada `docker-compose.yml`, container `web` hanya membuka port di loopback host (`127.0.0.1:3000:3000`).

1. Jalankan hanya container web:
   ```bash
   docker compose up -d --build web
   ```
2. Verifikasi healthcheck lokal di server:
   ```bash
   curl -fsS http://127.0.0.1:3000/api/health
   ```
3. Di **Cloudflare Zero Trust Dashboard → Networks → Tunnels → Tunnel Anda → Public Hostname**:
   - **Subdomain:** *(kosongkan untuk apex `bkpm.my.id`)*
   - **Domain:** `bkpm.my.id`
   - **Type:** `HTTP`
   - **URL:** `127.0.0.1:3000` (atau `localhost:3000`)

---

### Opsi B — Jalankan `cloudflared` Langsung di Dalam Docker Compose (`--profile tunnel`)
Gunakan opsi ini jika Anda ingin satu stack Docker terisolasi untuk `web` + `cloudflared`.

1. Pastikan `CLOUDFLARE_TUNNEL_TOKEN` sudah terisi di `.env`.
2. Jalankan kedua container sekaligus:
   ```bash
   docker compose --profile tunnel up -d --build
   ```
3. Di **Cloudflare Zero Trust Dashboard → Networks → Tunnels → Public Hostname**:
   - **Domain:** `bkpm.my.id`
   - **Type:** `HTTP`
   - **URL:** `web:3000` *(mengarah langsung ke nama service `web` di jaringan internal Docker `bkpm_net`!)*
4. Opsional: Tambahkan rute `www.bkpm.my.id` dengan aturan redirect ke `https://bkpm.my.id` di Cloudflare Redirect Rules.

---

## Langkah 3: Pengaturan Cloudflare Zero Trust & Keamanan Disarankan

1. **Akses Publik Situs Klinik:**
   - Karena situs ini adalah layanan informasi & reservasi pasien umum, hostname utama `https://bkpm.my.id` dibiarkan **terbuka untuk publik** (tanpa Zero Trust login gate) agar masyarakat dan peserta BPJS bisa mengakses jadwal serta formulir reservasi.
2. **Proteksi Zero Trust Access untuk Subdomain Staging / Admin (Opsional):**
   - Jika Anda membuat hostname tambahan seperti `staging.bkpm.my.id` atau `/api/health` internal di subdomain terpisah, lindungi lewat **Cloudflare Zero Trust → Access → Applications** dengan kebijakan email tim (`Allow -> Emails ending in ...`).
3. **SSL/TLS & Header IP Klien:**
   - Aktifkan mode SSL/TLS **Full (strict)** atau **Full** di Cloudflare, **Always Use HTTPS**, dan **Automatic HTTPS Rewrites**.
   - Pembatas laju (*rate limiter*) pada API aplikasi (`src/lib/rate-limit.ts`) sudah memprioritaskan header `cf-connecting-ip` dari Cloudflare secara otomatis.
4. **Hardening Server Ubuntu (UFW & SSH):**
   - Pastikan firewall `ufw` tetap menutup port `3000` dari luar (hanya izinkan port SSH Anda dengan autentikasi kunci SSH `PasswordAuthentication no`).
   - Pastikan akun pengguna Docker di server memiliki rotasi log aktif (sudah dikonfigurasi pada `docker-compose.yml` sebesar `10m x 3` file).

---

## Langkah 4: Pembaruan Aplikasi (*Update Deploy*)
Saat ada rilis baru dari Git:

```bash
cd /opt/klinik-bkpm
git pull origin main
docker compose up -d --build
# atau jika memakai Opsi B:
# docker compose --profile tunnel up -d --build
docker image prune -f
```
