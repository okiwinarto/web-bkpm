/**
 * Konfigurasi terpusat profil, metrik, lokasi, dan kontak Klinik Utama BKPM.
 * CATATAN DATA SINTETIS: Angka metrik komitmen, alamat cabang flagship, dan kontak
 * contoh di bawah disediakan sebagai placeholder realistis — ganti sesuai data resmi
 * cabang BKPM Anda atau melalui variabel lingkungan (.env).
 */

export const CLINIC_INFO = {
  brandShort: "KLINIK BKPM",
  brandFull: "Klinik Utama BKPM",
  brandSubtitle: "Balai Kesehatan Paru Masyarakat",
  tagline: "Menghadirkan napas yang tenang, diagnosis paru presisi, dan pendampingan medis berkesinambungan.",
  heroRotatingWords: [
    "Kesehatan Paru",
    "Diagnostik Presisi",
    "Pemulihan Napas",
  ],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://bkpm.my.id",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "628112345678",
  phoneDisplay: process.env.NEXT_PUBLIC_CLINIC_PHONE || "(024) 841-2090",
  emergencyLine: "(024) 841-2099",
  email: "informasi@bkpm.my.id",
  careerEmail: "karier@bkpm.my.id",
  address: {
    street: "Jl. Dr. Sutomo No. 48, Randusari",
    city: "Kota Semarang",
    province: "Jawa Tengah",
    postalCode: "50244",
    mapsQueryUrl: "https://maps.google.com/?q=Balai+Kesehatan+Paru+Masyarakat+Semarang",
  },
  hours: [
    { label: "Senin – Jumat", value: "07:00 – 20:00 WIB" },
    { label: "Sabtu", value: "07:30 – 15:00 WIB" },
    { label: "Poli Gawat Napas", value: "07:00 – 21:00 WIB" },
  ],
  manifesto:
    "Klinik Utama BKPM adalah pusat layanan spesialis paru dan kesehatan pernapasan yang memadukan ketepatan diagnostik modern dengan ruang perawatan yang tenang, manusiawi, dan mudah diakses bagi peserta BPJS Kesehatan maupun pasien umum.",
} as const;

export const CONVICTION_PILLARS = [
  {
    index: "01",
    title: "Diagnosis Sebelum Terapi",
    description:
      "Keluhan batuk berkepanjangan atau sesak tidak pernah ditangani berdasarkan perkiraan. Uji faal paru, radiologi digital, dan pemeriksaan molekuler dilakukan terarah sejak kunjungan awal.",
  },
  {
    index: "02",
    title: "Pendampingan Hingga Tuntas",
    description:
      "Pemulihan tuberkulosis, asma kronis, maupun PPOK menuntut kesinambungan. Tim perawat respirasi memantau kepatuhan obat dan edukasi keluarga di setiap fase kontrol.",
  },
  {
    index: "03",
    title: "Setara Bagi BPJS & Umum",
    description:
      "Standar ruang periksa, ketelitian dokter spesialis paru, dan alur pelayanan digital dirancang dengan martabat yang sama bagi pasien rujukan BPJS Kesehatan maupun pasien umum.",
  },
] as const;

export const PATIENT_FOCUS_COLUMNS = [
  {
    title: "RUANG YANG MENENANGKAN",
    description:
      "Sirkulasi udara terpisah antara ruang infeksius dan non-infeksius dengan pencahayaan alami agar pasien bernapas lebih lega sejak tiba di lobi klinik.",
  },
  {
    title: "KOMUNIKASI TANPA TERGESA",
    description:
      "Setiap hasil rontgen, spirometri, dan rencana pengobatan dijelaskan dalam bahasa sederhana yang dipahami pasien dan pendamping keluarga.",
  },
] as const;

export const VISION_MISSION = {
  vision:
    "Menjadi klinik utama spesialis kesehatan paru rujukan yang dipercaya masyarakat karena ketelitian klinis, pencegahan dini, dan pengalaman perawatan yang bermartabat.",
  missionParagraphs: [
    "Menyelenggarakan pelayanan pemeriksaan, pengobatan, dan rehabilitasi paru berbasis bukti ilmiah terkini melalui kolaborasi dokter spesialis paru, perawat respirasi, dan analis laboratorium terlatih.",
    "Memastikan seluruh lapisan masyarakat memperoleh akses skrining TBC, tata laksana asma/PPOK, dan konseling berhenti merokok dalam alur yang cepat, transparan, dan terintegrasi secara digital.",
  ],
} as const;

export const COMMITMENT_METRICS = [
  {
    label: "MENDAMPINGI MASYARAKAT SEJAK",
    value: "2014",
    note: "Dedikasi layanan khusus kesehatan paru",
  },
  {
    label: "TENAGA MEDIS & PENUNJANG",
    value: "42+",
    note: "Dokter Sp.P, perawat respirasi & analis",
  },
  {
    label: "HASIL LAB TCM & RONTGEN",
    value: "< 2 Jam",
    note: "Estimasi pembacaan diagnostik di hari yang sama",
  },
] as const;

export const ACCREDITATIONS_PARTNERS = [
  { code: "KEMENKES RI", name: "Kementerian Kesehatan RI" },
  { code: "BPJS KESEHATAN", name: "Fasilitas Rujukan Tingkat Lanjut" },
  { code: "PDPI", name: "Perhimpunan Dokter Paru Indonesia" },
  { code: "DINKES", name: "Dinas Kesehatan Provinsi" },
  { code: "PARIPURNA", name: "Akreditasi Klinik Utama" },
  { code: "SATUSEHAT", name: "Terintegrasi Rekam Medis Nasional" },
] as const;

export const CLINIC_VALUES = [
  {
    index: "01",
    title: "Ketelitian Klinis",
    description: "Setiap keputusan medis ditopang bukti objektif radiologi, spirometri, dan laboratorium terkalibrasi.",
  },
  {
    index: "02",
    title: "Kebersamaan & Empati",
    description: "Mendengarkan keluhan napas pasien dengan sabar tanpa menghakimi riwayat penyakit maupun gaya hidup.",
  },
  {
    index: "03",
    title: "Keselamatan Udara",
    description: "Zonasi tekanan negatif dan ventilasi HEPA ketat menjaga pasien, keluarga, dan tenaga kesehatan tetap aman.",
  },
  {
    index: "04",
    title: "Transparansi Biaya & Alur",
    description: "Informasi cakupan BPJS Kesehatan dan tarif tindakan umum disampaikan jelas sebelum tindakan dilakukan.",
  },
  {
    index: "05",
    title: "Keberlanjutan Edukasi",
    description: "Pasien pulang membawa pemahaman teknik inhaler yang tepat, jadwal kontrol jelas, dan jalur konsultasi terbuka.",
  },
] as const;

export interface ClinicZone {
  index: string;
  id: string;
  name: string;
  wing: string;
  floor: string;
  description: string;
  x: number;
  y: number;
  priority?: boolean;
}

export const CLINIC_ZONES: ClinicZone[] = [
  {
    index: "01",
    id: "atrium",
    name: "Atrium Registrasi & Triase",
    wing: "Sayap Timur",
    floor: "Lantai 1",
    description:
      "Meja pendaftaran BPJS & Umum, pemindaian QR rujukan, serta skrining awal gejala batuk dan saturasi oksigen.",
    x: 205,
    y: 235,
    priority: true,
  },
  {
    index: "02",
    id: "poli-paru",
    name: "Poliklinik Spesialis Paru",
    wing: "Sayap Tengah",
    floor: "Lantai 1",
    description:
      "Ruang konsultasi tenang untuk konsultasi dokter Sp.P, evaluasi asma, PPOK, infeksi saluran napas, dan tindak lanjut kontrol.",
    x: 395,
    y: 170,
  },
  {
    index: "03",
    id: "radiologi",
    name: "Unit Radiologi Digital DR",
    wing: "Sayap Barat",
    floor: "Lantai 1",
    description:
      "Foto toraks resolusi tinggi dengan dosis radiasi rendah dan pengiriman hasil langsung ke sistem dokter dalam hitungan menit.",
    x: 560,
    y: 155,
  },
  {
    index: "04",
    id: "spirometri",
    name: "Laboratorium Faal Paru & Nebulisasi",
    wing: "Sayap Tengah",
    floor: "Lantai 2",
    description:
      "Pemeriksaan kapasitas paru (spirometri), uji bronkodilator, ruang terapi inhalasi tertutup, dan rehabilitasi pernapasan.",
    x: 425,
    y: 295,
  },
  {
    index: "05",
    id: "tcm-lab",
    name: "Lab Mikroskopis & TCM Molekuler",
    wing: "Paviliun Terpisah",
    floor: "Sayap Selatan",
    description:
      "Paviliun berventilasi khusus untuk pengambilan sampel dahak yang aman serta deteksi cepat TBC dengan teknologi TCM.",
    x: 685,
    y: 250,
    priority: true,
  },
  {
    index: "06",
    id: "farmasi-edukasi",
    name: "Farmasi & Klinik Berhenti Merokok",
    wing: "Sayap Timur",
    floor: "Lantai 1",
    description:
      "Pelayanan obat paru lengkap termasuk peragaan langsung teknik pemakaian inhaler serta ruang konseling penghentian rokok.",
    x: 245,
    y: 125,
  },
];
