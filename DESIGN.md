# Design System — Klinik Utama BKPM (`bkpm.my.id`)

Dokumen ini merekam keputusan visual resmi yang diterapkan pada aplikasi web Klinik Utama BKPM, terinspirasi oleh ketenangan editorial `bwbhospitalitycompany.com` dan ditingkatkan untuk kebutuhan layanan medis paru.

## 1. Palet Warna (`src/app/globals.css` `@theme`)
| Token | Hex | Peran |
|---|---|---|
| `--color-canvas` | `#FFFFFF` | Latar kanvas utama galeri putih yang lapang dan bersih |
| `--color-surface-warm` | `#F6F6F3` | Latar blok informasi sekunder, kartu ringkas, dan placeholder gambar |
| `--color-olive` | `#485542` | Warna khas merek: judul utama, blok pernyataan/grid penuh, pita akreditasi |
| `--color-olive-dark` | `#364131` | Status hover/aktif pada tombol hijau zaitun |
| `--color-olive-muted` | `#465341` | Nomor indeks `01`–`09` dan aksen sekunder |
| `--color-olive-tint` | `#DCE2D9` | Teks sekunder dengan kontras tinggi di atas permukaan `#485542` |
| `--color-sage` | `#7D827B` | Metadata tanggal, kategori artikel, dan teks pendukung minor di atas putih |
| `--color-ink` | `#181818` | Teks utama dan isi paragraf dengan keterbacaan maksimal |
| `--color-ochre` | `#B88A44` | Penanda prioritas, fokus ring `:focus-visible`, dan pin zona kritis |

## 2. Tipografi
- **Display & Headings:** `Montserrat` (`400`, `500`, `600`) — memberi kesan arsitektural, berwibawa, dan seimbang pada indeks bernomor.
- **Body, Jadwal & Formulir:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) — keterbacaan tajam di layar seluler untuk informasi medis, formulir reservasi, dan jam praktik (menggunakan `tabular-nums`).

## 3. Geometri & Ritme
- **Sudut Tajam (`0px`):** Foto, blok olive, kartu layanan, tombol, modal, dan input menggunakan sudut `0px`. Bentuk melingkar hanya digunakan pada emblem SVG BKPM (`BkpmEmblem`) dan pin peta zonasi.
- **Irama Halaman:** Bergantian secara teratur antara foto split asimetris, *photo breather* 16:9 penuh, dan blok `#485542` agar sesi gulir panjang tetap ringan.
- **Permukaan Browser:** `::selection` (`#485542` / `#FFFFFF`), `caret-color`, `:focus-visible` (`2px solid #B88A44`), dan scrollbar tipis disesuaikan dengan palet klinik.

## 4. Peningkatan Terhadap Situs Referensi (`bwbhospitalitycompany.com`)
1. **Adaptive Sticky Header:** Transparan di puncak halaman beranda dan berubah mulus menjadi latar solid/frosted putih dengan garis bawah tipis saat di-*scroll* atau pada halaman dalam sehingga tautan tidak pernah bertabrakan dengan teks maupun hilang di atas blok `#485542`.
2. **Keseimbangan Hero Dinamis:** Teks rotasi pada hero menggunakan transisi `AnimatePresence` berkesinambungan dan tidak menghilang menjadi ruang kosong.
3. **Arsitektur Multi-Halaman Tanpa 404:** Seluruh layanan, jadwal dokter, reservasi, edukasi paru, dan halaman legal (`/privasi`, `/syarat-ketentuan`) memiliki rute khusus yang lengkap.
4. **Denah Interaktif Responsif:** Indeks zona `01–06` ditata dengan CSS Grid responsif sehingga tidak pernah tumpang tindih pada layar menengah maupun seluler.
