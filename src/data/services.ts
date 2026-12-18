export interface ClinicService {
  index: string;
  slug: string;
  category: "unggulan" | "penunjang";
  title: string;
  shortTitle: string;
  summary: string;
  leadDescription: string;
  duration: string;
  coverage: string;
  bpjsEligible: boolean;
  procedures: string[];
  preparations: string[];
  recommendedDoctorIds: string[];
}

export const CLINIC_SERVICES: ClinicService[] = [
  {
    index: "01",
    slug: "poli-spesialis-paru",
    category: "unggulan",
    title: "Poliklinik Spesialis Paru",
    shortTitle: "POLI SPESIALIS PARU",
    summary:
      "Konsultasi komprehensif gangguan saluran napas akut maupun kronis langsung bersama dokter spesialis paru (Sp.P).",
    leadDescription:
      "Menangani evaluasi batuk kronis lebih dari dua minggu, pneumonia, efusi pleura, infeksi pasca-COVID, hingga keluhan sesak saat beraktivitas dengan pendekatan diagnostik terpadu.",
    duration: "20–30 menit / kunjungan",
    coverage: "BPJS Kesehatan (Rujukan FKTP) & Umum",
    bpjsEligible: true,
    procedures: [
      "Anamnesis riwayat napas dan paparan lingkungan kerja secara menyeluruh",
      "Pemeriksaan fisik toraks, auskultasi paru, dan pengukuran saturasi oksigen",
      "Pembacaan langsung hasil foto toraks digital dan uji faal paru",
      "Penyusunan rencana terapi jangka pendek maupun kontrol berkala",
    ],
    preparations: [
      "Bawa hasil foto toraks atau ringkasan lab terdahulu bila ada",
      "Catat daftar obat dan inhaler yang sedang digunakan di rumah",
      "Untuk pasien BPJS Kesehatan, siapkan surat rujukan aktif dari FKTP",
    ],
    recommendedDoctorIds: ["dr-hendra-wijaya", "dr-siti-rahmawati"],
  },
  {
    index: "02",
    slug: "klinik-tuberkulosis-terpadu",
    category: "unggulan",
    title: "Klinik Tuberkulosis Terpadu",
    shortTitle: "KLINIK TBC TERPADU",
    summary:
      "Deteksi molekuler cepat (TCM), pemantauan OAT tuntas, dan skrining kontak erat keluarga di zona bertekanan khusus.",
    leadDescription:
      "Layanan terdedikasi untuk memastikan pasien tuberkulosis sensitif obat maupun pasien dengan gejala curiga TBC memperoleh kepastian diagnosis cepat, obat terjamin, dan pendampingan penuh hingga dinyatakan sembuh.",
    duration: "30–45 menit (termasuk edukasi perawat)",
    coverage: "Program Nasional TBC & BPJS / Umum",
    bpjsEligible: true,
    procedures: [
      "Skrining gejala klinis serta pemeriksaan dahak mikroskopis dan Tes Cepat Molekuler (TCM)",
      "Pemberian Obat Anti Tuberkulosis (OAT) terstandar Kemenkes RI",
      "Pemantauan efek samping obat, evaluasi berat badan, dan cek dahak berkala",
      "Edukasi etika batuk, ventilasi rumah, serta pemeriksaan kontak serumah",
    ],
    preparations: [
      "Disarankan membawa sampel dahak pagi atau pengambilan di bilik khusus klinik",
      "Kenakan masker medis selama berada di area tunggu",
      "Pendamping keluarga dipersilakan ikut untuk sesi edukasi pengawas minum obat",
    ],
    recommendedDoctorIds: ["dr-hendra-wijaya", "dr-budi-santoso"],
  },
  {
    index: "03",
    slug: "layanan-asma-dan-ppok",
    category: "unggulan",
    title: "Layanan Asma & PPOK",
    shortTitle: "LAYANAN ASMA & PPOK",
    summary:
      "Pengendalian jangka panjang asma bronkial dan Penyakit Paru Obstruktif Kronis agar frekuensi kekambuhan menurun drastis.",
    leadDescription:
      "Fokus pada pencegahan serangan sesak berulang melalui pengukuran fungsi paru objektif, penyesuaian dosis inhaler, serta rencana aksi tertulis menghadapi pemicu alergi atau perubahan cuaca.",
    duration: "25–35 menit",
    coverage: "BPJS Kesehatan & Pasien Umum",
    bpjsEligible: true,
    procedures: [
      "Evaluasi derajat kontrol asma atau PPOK menggunakan skor klinis terstandar",
      "Pelatihan dan koreksi langsung teknik penggunaan inhaler (MDI, DPI, Turbuhaler)",
      "Terapi inhalasi nebulisasi bila terdapat gejala mengi atau sesak akut",
      "Penyusunan kartu rencana aksi (Asthma Action Plan) pribadi pasien",
    ],
    preparations: [
      "Bawa perangkat inhaler pribadi agar dokter/apoteker dapat mengevaluasi tekniknya",
      "Jika direncanakan spirometri, hindari penggunaan bronkodilator kerja pendek 4–6 jam sebelumnya bila kondisi stabil",
    ],
    recommendedDoctorIds: ["dr-siti-rahmawati", "dr-nadia-kusuma"],
  },
  {
    index: "04",
    slug: "berhenti-merokok",
    category: "unggulan",
    title: "Klinik Berhenti Merokok (UBM)",
    shortTitle: "BERHENTI MEROKOK",
    summary:
      "Program pendampingan terstruktur selama 12 minggu dengan pengukuran CO napas dan dukungan perilaku maupun farmakoterapi.",
    leadDescription:
      "Dirancang tanpa penghakiman bagi perokok aktif maupun pengguna rokok elektrik yang ingin memulihkan kapasitas paru melalui strategi bertahap yang realistis.",
    duration: "30 menit per sesi konseling",
    coverage: "Pasien Umum & Konsultasi Rujukan",
    bpjsEligible: false,
    procedures: [
      "Pengukuran kadar karbon monoksida (CO) udara napas sebagai tolok ukur awal",
      "Penilaian tingkat ketergantungan nikotin dan pemicu kebiasaan harian",
      "Penetapan tanggal berhenti (quit date) dan strategi mengatasi gejala putus nikotin",
      "Terapi suportif dan pemantauan fungsi paru di minggu ke-2, ke-4, dan ke-12",
    ],
    preparations: [
      "Tidak perlu syarat puasa atau rujukan khusus untuk memulai sesi pertama",
      "Siapkan komitmen untuk menentukan target tanggal berhenti bersama konselor",
    ],
    recommendedDoctorIds: ["dr-nadia-kusuma", "dr-budi-santoso"],
  },
  {
    index: "05",
    slug: "uji-faal-paru-spirometri",
    category: "unggulan",
    title: "Uji Faal Paru & Spirometri",
    shortTitle: "UJI FAAL PARU",
    summary:
      "Pengukuran volume dan kecepatan aliran udara paru secara presisi untuk membedakan asma, PPOK, maupun kelainan restriktif.",
    leadDescription:
      "Menggunakan spirometer digital terkalibrasi harian dengan mouthpiece sekali pakai yang higienis dan pendampingan instruktur respirasi agar hasil grafik akurat.",
    duration: "20–30 menit",
    coverage: "BPJS Kesehatan & Pasien Umum / MCU Kerja",
    bpjsEligible: true,
    procedures: [
      "Kalibrasi alat dan pencatatan tinggi badan, berat badan, serta usia pasien",
      "Manuver hembusan napas paksa (FVC, FEV1) minimal 3 kali pengulangan konsisten",
      "Uji bronkodilator pasca-inhalasi bila diindikasikan oleh dokter Sp.P",
      "Interpretasi grafik kurva aliran-volume di hari yang sama",
    ],
    preparations: [
      "Kenakan pakaian yang longgar dan nyaman di area dada",
      "Hindari makan terlalu kenyang, merokok, atau olahraga berat 2 jam sebelum tes",
    ],
    recommendedDoctorIds: ["dr-siti-rahmawati", "dr-nadia-kusuma"],
  },
  {
    index: "06",
    slug: "medical-check-up-respirasi",
    category: "unggulan",
    title: "Medical Check-Up Respirasi",
    shortTitle: "MCU RESPIRASI",
    summary:
      "Paket pemeriksaan kelayakan kesehatan paru bagi pekerja industri berdebu, calon tenaga kerja, dan jamaah perjalanan.",
    leadDescription:
      "Paket efisien satu pintu mencakup konsultasi dokter paru, foto toraks digital, dan spirometri dengan penerbitan surat keterangan resmi klinik.",
    duration: "60–90 menit selesai di tempat",
    coverage: "Pasien Umum & Kerja Sama Korporasi",
    bpjsEligible: false,
    procedures: [
      "Pemeriksaan fisik umum dan riwayat pajanan debu/bahan kimia kerja",
      "Foto toraks digital PA resolusi tinggi",
      "Uji spirometri dasar atau tes mantoux sesuai kebutuhan instansi",
      "Penerbitan sertifikat kesehatan paru resmi oleh dokter Sp.P",
    ],
    preparations: [
      "Bawa kartu identitas resmi (KTP/Paspor) dan surat pengantar instansi bila ada",
      "Lepaskan aksesoris logam di area dada saat pemotretan radiologi",
    ],
    recommendedDoctorIds: ["dr-budi-santoso", "dr-hendra-wijaya"],
  },
  // 6 Unit Penunjang Diagnostik
  {
    index: "01",
    slug: "radiologi-digital-dr",
    category: "penunjang",
    title: "Radiologi Digital (Foto Toraks DR)",
    shortTitle: "RADIOLOGI DIGITAL DR",
    summary:
      "Pencitraan paru beresolusi tinggi dengan teknologi Digital Radiography dosis rendah yang langsung terhubung ke ruang dokter.",
    leadDescription:
      "Mempercepat akurasi pembacaan kelainan parenkim paru, pembesaran jantung, maupun efusi pleura tanpa perlu menunggu pencetakan film konvensional.",
    duration: "15 menit + pembacaan < 60 menit",
    coverage: "BPJS Kesehatan & Pasien Umum",
    bpjsEligible: true,
    procedures: [
      "Verifikasi identitas dan instruksi posisi berdiri/duduk yang nyaman",
      "Pengambilan citra Digital Radiography dengan pelindung radiasi standar",
      "Telaah hasil oleh dokter radiologi & spesialis paru",
    ],
    preparations: [
      "Informasikan kepada petugas bila sedang hamil atau ada kemungkinan hamil",
      "Ganti pakaian ke baju pemeriksaan khusus bebas kancing/resleting logam",
    ],
    recommendedDoctorIds: ["dr-hendra-wijaya"],
  },
  {
    index: "02",
    slug: "laboratorium-tcm-dahak",
    category: "penunjang",
    title: "Laboratorium TCM & Mikrobiologi Dahak",
    shortTitle: "LAB TCM & DAHAK",
    summary:
      "Deteksi molekuler bakteri Tuberkulosis sekaligus sensitivitas obat dalam waktu sekitar dua jam dengan tingkat akurasi tinggi.",
    leadDescription:
      "Laboratorium berstandar biosafety dilengkapi bilik pengambilan dahak di ruang terbuka bertekanan negatif untuk melindungi kenyamanan pasien lain.",
    duration: "Pengambilan 10 menit · Hasil ±2 jam",
    coverage: "Program Nasional TBC, BPJS & Umum",
    bpjsEligible: true,
    procedures: [
      "Edukasi teknik mengeluarkan dahak dari saluran napas dalam (bukan air liur)",
      "Uji mikroskopis BTA maupun cartridge Tes Cepat Molekuler (TCM)",
      "Pelaporan hasil terenkripsi langsung ke rekam medis poli",
    ],
    preparations: [
      "Berkumur dengan air putih bersih sebelum mengeluarkan sampel dahak",
      "Sampel dahak pagi hari memberikan kepadatan bakteri paling optimal",
    ],
    recommendedDoctorIds: ["dr-hendra-wijaya", "dr-budi-santoso"],
  },
  {
    index: "03",
    slug: "rehabilitasi-fisioterapi-napas",
    category: "penunjang",
    title: "Rehabilitasi & Fisioterapi Napas",
    shortTitle: "FISIOTERAPI NAPAS",
    summary:
      "Latihan penguatan otot pernapasan, drainase postural, dan teknik batuk efektif pasca-infeksi maupun PPOK kronis.",
    leadDescription:
      "Membantu pasien kembali beraktivitas tanpa mudah terengah melalui latihan pernapasan diafragma yang terukur sesuai kapasitas fisik masing-masing.",
    duration: "30–40 menit per sesi",
    coverage: "BPJS Kesehatan & Pasien Umum",
    bpjsEligible: true,
    procedures: [
      "Penilaian toleransi aktivitas (6-minute walk test) sebelum program",
      "Latihan pursed-lip breathing dan pernapasan diafragma",
      "Fisioterapi dada untuk membantu pengeluaran dahak yang tertahan",
    ],
    preparations: [
      "Gunakan pakaian olahraga atau kaus ringan dan alas kaki yang stabil",
      "Pastikan sudah sarapan ringan minimal 1 jam sebelum latihan",
    ],
    recommendedDoctorIds: ["dr-nadia-kusuma"],
  },
  {
    index: "04",
    slug: "terapi-inhalasi-nebulisasi",
    category: "penunjang",
    title: "Unit Terapi Inhalasi & Nebulisasi",
    shortTitle: "TERAPI NEBULISASI",
    summary:
      "Ruang nebulisasi terpisah untuk meredakan penyempitan saluran napas dan mengencerkan lendir secara cepat dan aman.",
    leadDescription:
      "Setiap bilik inhalasi dibersihkan dengan sterilisasi udara antar-pasien dan menggunakan selang masker baru sekali pakai untuk mencegah infeksi silang.",
    duration: "15–20 menit",
    coverage: "BPJS Kesehatan & Pasien Umum",
    bpjsEligible: true,
    procedures: [
      "Pengecekan tanda vital dan saturasi oksigen sebelum dan sesudah inhalasi",
      "Pemberian uap obat bronkodilator atau mukolitik sesuai dosis dokter",
      "Observasi perbaikan bunyi napas sebelum pasien diizinkan pulang",
    ],
    preparations: [
      "Tidak ada persiapan khusus; tersedia bagi pasien dewasa maupun anak",
    ],
    recommendedDoctorIds: ["dr-siti-rahmawati", "dr-nadia-kusuma"],
  },
  {
    index: "05",
    slug: "farmasi-respirasi-lengkap",
    category: "penunjang",
    title: "Instalasi Farmasi Respirasi",
    shortTitle: "FARMASI RESPIRASI",
    summary:
      "Ketersediaan obat paru lengkap — mulai dari inhaler controller, reliever, hingga regimen OAT — disertai konseling apoteker.",
    leadDescription:
      "Apoteker mendemonstrasikan cara membersihkan, menyimpan, dan mengecek sisa dosis setiap inhaler agar pengobatan di rumah efektif 100%.",
    duration: "10–15 menit penyiapan resep",
    coverage: "BPJS Kesehatan & Pasien Umum",
    bpjsEligible: true,
    procedures: [
      "Telaah resep ganda oleh apoteker klinis untuk mencegah interaksi obat",
      "Peragaan langsung penggunaan alat inhaler atau spacer anak",
      "Penyerahan kartu pengingat jadwal kontrol dan cara penyimpanan obat",
    ],
    preparations: [
      "Informasikan riwayat alergi obat saat menyerahkan resep atau e-resep",
    ],
    recommendedDoctorIds: ["dr-siti-rahmawati"],
  },
  {
    index: "06",
    slug: "konseling-gizi-imunitas",
    category: "penunjang",
    title: "Konseling Gizi Pemulihan Paru",
    shortTitle: "GIZI PEMULIHAN PARU",
    summary:
      "Pendampingan nutrisi tinggi protein dan mikronutrien untuk mempercepat pemulihan pasien TBC serta menjaga massa otot pasien PPOK.",
    leadDescription:
      "Pasien gangguan paru kronis membutuhkan asupan energi lebih tinggi untuk bernapas; ahli gizi kami menyusun panduan menu rumahan yang terjangkau.",
    duration: "25 menit per sesi",
    coverage: "Terintegrasi Layanan Klinik & Umum",
    bpjsEligible: true,
    procedures: [
      "Pengukuran indeks massa tubuh dan riwayat asupan makan 24 jam",
      "Penyusunan menu pemulihan harian berbahan pangan lokal yang mudah didapat",
      "Pemantauan kenaikan berat badan di tiap kunjungan kontrol paru",
    ],
    preparations: [
      "Catat makanan harian 2 hari terakhir dan kendala nafsu makan bila ada",
    ],
    recommendedDoctorIds: ["dr-budi-santoso"],
  },
];

export const FEATURED_SERVICES = CLINIC_SERVICES.filter(
  (item) => item.category === "unggulan",
);

export const SUPPORT_SERVICES = CLINIC_SERVICES.filter(
  (item) => item.category === "penunjang",
);

export function getServiceBySlug(slug: string): ClinicService | undefined {
  return CLINIC_SERVICES.find((service) => service.slug === slug);
}
