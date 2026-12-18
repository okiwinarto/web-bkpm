export interface EducationArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  authorId: string;
  coverImage: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    slug: "mengenali-tanda-tbc-sejak-dini",
    title: "Batuk Lebih dari Dua Minggu: Kapan Harus Skrining TBC?",
    category: "Pencegahan Infeksi",
    publishedAt: "14 Desember 2026",
    readMinutes: 5,
    authorId: "dr-hendra-wijaya",
    coverImage: "/images/split-facade.jpg",
    excerpt:
      "Tidak semua batuk lama adalah tuberkulosis, tetapi pemeriksaan dahak lebih awal memutus risiko penularan ke keluarga di rumah sekaligus mempercepat pemulihan.",
    keyTakeaways: [
      "Batuk berdahak maupun tidak berdahak ≥ 2 minggu perlu dievaluasi dokter paru.",
      "Tes Cepat Molekuler (TCM) kini memberi hasil dalam hitungan jam.",
      "Tuberkulosis dapat disembuhkan tuntas bila Obat Anti Tuberkulosis diminum tanpa putus.",
    ],
    sections: [
      {
        heading: "Gejala yang Sering Dianggap Batuk Biasa",
        paragraphs: [
          "Banyak pasien menunda periksa karena merasa batuk masih bisa diredakan obat bebas atau mengira sekadar radang tenggorokan akibat perubahan cuaca. Padahal, batuk yang bertahan lebih dari empat belas hari adalah sinyal utama bagi saluran napas untuk dievaluasi secara objektif.",
          "Selain batuk, perhatikan tanda penyerta seperti demam ringan yang sering muncul sore hingga malam hari, keringat malam tanpa aktivitas fisik berat, penurunan nafsu makan, serta berat badan yang menyusut bertahap dalam satu hingga dua bulan terakhir.",
        ],
      },
      {
        heading: "Mengapa Pemeriksaan TCM Lebih Akurat",
        paragraphs: [
          "Di Klinik Utama BKPM, pemeriksaan dahak menggunakan teknologi Tes Cepat Molekuler (TCM) dapat mendeteksi DNA kuman Mycobacterium tuberculosis dengan sensitivitas jauh lebih tinggi dibandingkan mikroskop biasa, sekaligus menilai apakah kuman masih sensitif terhadap obat utama.",
          "Prosedur ini aman, tidak menyakitkan, dan dipadukan dengan foto toraks digital sehingga pasien tidak harus bolak-balik di hari yang berbeda.",
        ],
      },
      {
        heading: "Langkah Aman di Rumah Selama Menunggu Hasil",
        paragraphs: [
          "Pastikan ruangan di rumah memiliki pertukaran udara dan cahaya matahari langsung setiap pagi. Gunakan masker medis ketika berinteraksi dekat dengan anak kecil atau lansia, dan biasakan menutup mulut dengan tisu atau siku bagian dalam saat batuk.",
        ],
      },
    ],
  },
  {
    slug: "menggunakan-inhaler-asma-dengan-tepat",
    title: "Kesalahan Umum Pemakaian Inhaler yang Membuat Asma Sering Kambuh",
    category: "Tata Laksana Asma",
    publishedAt: "08 Desember 2026",
    readMinutes: 4,
    authorId: "dr-siti-rahmawati",
    coverImage: "/images/split-consultation.jpg",
    excerpt:
      "Sekitar separuh obat semprot tidak mencapai paru-paru bila koordinasi napas keliru. Kenali langkah sederhana agar terapi asma dan PPOK bekerja penuh.",
    keyTakeaways: [
      "Selalu hembuskan napas sampai kosong sebelum menghirup inhaler.",
      "Tahan napas 5–10 detik setelah mengisap obat agar partikel menempel di saluran napas.",
      "Berkumur setelah memakai inhaler kortikosteroid mencegah sariawan mulut.",
    ],
    sections: [
      {
        heading: "Obat Sudah Rutin, Mengapa Napas Masih Berat?",
        paragraphs: [
          "Dalam praktik poli asma, keluhan obat terasa tidak mempan sering kali bukan disebabkan dosis yang kurang, melainkan teknik penghisapan yang kurang tepat. Mengisap terlalu cepat pada inhaler dosis terukur (MDI) membuat sebagian besar obat tertahan di bagian belakang tenggorokan.",
          "Sebaliknya, pada inhaler serbuk kering (DPI), tarikan napas harus cukup kuat dan dalam sejak detik pertama agar serbuk terlepas sempurna ke saluran bronkus.",
        ],
      },
      {
        heading: "Lima Langkah Praktis Sebelum & Sesudah Semprot",
        paragraphs: [
          "Pertama, duduk atau berdiri tegak dan buka tutup inhaler lalu kocok (khusus jenis aerosol MDI). Kedua, buang napas perlahan jauh dari mulut inhaler hingga paru terasa lega. Ketiga, rapatkan bibir di corong alat, tekan tabung bersamaan dengan tarikan napas perlahan dan dalam.",
          "Keempat, lepaskan alat dari mulut lalu tahan napas selama 10 detik (atau senyaman mungkin) agar obat mengendap. Kelima, bila inhaler mengandung kortikosteroid pencegah radang, berkumurlah dengan air bersih dan buang air kumuran tersebut.",
        ],
      },
    ],
  },
  {
    slug: "apa-itu-spirometri-dan-siapa-yang-membutuhkannya",
    title: "Mengenal Uji Spirometri: Mengukur Usia dan Kapasitas Napas Anda",
    category: "Diagnostik Paru",
    publishedAt: "01 Desember 2026",
    readMinutes: 4,
    authorId: "dr-budi-santoso",
    coverImage: "/images/hero-diagnostics.jpg",
    excerpt:
      "Berbeda dari foto rontgen yang memotret struktur, spirometri membaca seberapa bebas aliran udara keluar masuk paru-paru Anda secara fungsional.",
    keyTakeaways: [
      "Spirometri adalah standar emas untuk memastikan diagnosis asma dan PPOK.",
      "Prosedur berlangsung singkat sekitar 20 menit dan tanpa rasa sakit.",
      "Perokok usia > 40 tahun atau pekerja area berdebu sangat disarankan melakukan pemeriksaan berkala.",
    ],
    sections: [
      {
        heading: "Struktur vs Fungsi Paru",
        paragraphs: [
          "Foto toraks sangat penting untuk melihat gambaran jaringan paru dan tulang dada, namun penyempitan ringan di saluran napas sering kali tampak normal pada foto rontgen. Di sinilah peran uji faal paru atau spirometri melengkapi pemeriksaan dokter.",
          "Melalui corong steril sekali pakai, alat akan mencatat dua angka utama: volume udara total yang mampu dihembuskan (FVC) serta volume udara yang berhasil keluar dalam satu detik pertama (FEV1).",
        ],
      },
      {
        heading: "Siapa yang Perlu Menjalani Tes Ini?",
        paragraphs: [
          "Dokter umumnya menyarankan spirometri bagi pasien dengan mengi berulang, napas terasa pendek saat menaiki satu lantai tangga, riwayat merokok jangka panjang, maupun karyawan yang bekerja di lingkungan berdebu kayu, tekstil, atau bahan kimia.",
        ],
      },
    ],
  },
  {
    slug: "cara-realistis-berhenti-merokok-tanpa-menyiksa",
    title: "Strategi 12 Minggu Memulihkan Paru Setelah Berhenti Merokok",
    category: "Gaya Hidup Sehat",
    publishedAt: "24 November 2026",
    readMinutes: 6,
    authorId: "dr-nadia-kusuma",
    coverImage: "/images/split-values.jpg",
    excerpt:
      "Berhenti merokok bukan sekadar adu tekad, melainkan mengelola pemicu kebiasaan dan gejala putus nikotin secara terencana bersama tenaga medis.",
    keyTakeaways: [
      "Dalam 48 jam setelah berhenti, kadar karbon monoksida darah turun mendekati normal.",
      "Minggu ke-2 hingga ke-12 menunjukkan perbaikan nyata pada sirkulasi dan kebersihan silia saluran napas.",
      "Konseling UBM membantu mengganti rutinitas merokok tanpa ketergantungan emosional.",
    ],
    sections: [
      {
        heading: "Mengapa Niat Saja Sering Gagal di Hari Ketiga",
        paragraphs: [
          "Sebagian besar kekambuhan terjadi dalam tujuh hari pertama karena tubuh menghadapi gejala putus nikotin — mulai dari sulit fokus, gelisah, hingga rasa hambar setelah makan. Mengandalkan kemauan semata tanpa menyiapkan pengganti kebiasaan membuat otak mencari jalan pintas kembali ke rokok.",
        ],
      },
      {
        heading: "Pendekatan Terstruktur di Klinik UBM BKPM",
        paragraphs: [
          "Pada kunjungan pertama, konselor mengukur kadar gas karbon monoksida napas agar Anda melihat perkembangan biologis secara nyata di setiap sesi kontrol. Bersama dokter, Anda menentukan tanggal berhenti yang paling minim stres serta opsi dukungan terapi nikotin yang aman bila diperlukan.",
          "Dalam tiga bulan konsistensi, banyak peserta melaporkan bangun pagi dengan tenggorokan lebih bersih, tidur lebih nyenyak, dan napas jauh lebih panjang saat berjalan cepat.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): EducationArticle | undefined {
  return EDUCATION_ARTICLES.find((article) => article.slug === slug);
}
