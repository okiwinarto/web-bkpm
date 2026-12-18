export type PathwayKey = "bpjs" | "umum";

export interface JourneyStage {
  stageTitle: string;
  stageSummary: string;
  steps: {
    index: string;
    title: string;
    detail: string;
  }[];
}

export interface PathwayGuide {
  label: string;
  subtitle: string;
  documents: string[];
  stages: JourneyStage[];
}

export const PATIENT_JOURNEYS: Record<PathwayKey, PathwayGuide> = {
  bpjs: {
    label: "Peserta BPJS Kesehatan",
    subtitle: "Alur rujukan berjenjang dari FKTP menuju Poliklinik Spesialis Paru",
    documents: [
      "KTP asli atau identitas digital (IKD)",
      "Kartu BPJS Kesehatan aktif / Aplikasi Mobile JKN",
      "Surat Rujukan aktif dari Puskesmas / Klinik FKTP (atau Surat Kontrol untuk kunjungan ulang)",
    ],
    stages: [
      {
        stageTitle: "TAHAP PENDAFTARAN",
        stageSummary: "Validasi rujukan dan skrining awal gejala pernapasan",
        steps: [
          {
            index: "01",
            title: "Daftar Online / Mobile JKN",
            detail:
              "Pesan jadwal kunjungan melalui laman reservasi BKPM atau antrean Mobile JKN sebelum tiba di klinik.",
          },
          {
            index: "02",
            title: "Verifikasi SEP di Atrium",
            detail:
              "Petugas memverifikasi surat rujukan FKTP dan menerbitkan Surat Eligibilitas Peserta (SEP) secara cepat.",
          },
          {
            index: "03",
            title: "Triase & Vital Sign",
            detail:
              "Perawat mengukur tekanan darah, suhu, saturasi oksigen, serta memilah zona tunggu aman.",
          },
        ],
      },
      {
        stageTitle: "TAHAP PEMERIKSAAN",
        stageSummary: "Konsultasi dokter Sp.P dan pemeriksaan penunjang terarah",
        steps: [
          {
            index: "04",
            title: "Konsultasi Dokter Sp.P",
            detail:
              "Pemeriksaan menyeluruh di Poli Paru dengan dokter spesialis sesuai jadwal kunjungan Anda.",
          },
          {
            index: "05",
            title: "Foto Toraks & Lab TCM",
            detail:
              "Bila diperlukan, pasien diarahkan langsung ke Radiologi DR atau Lab Dahak/TCM di lantai yang sama.",
          },
          {
            index: "06",
            title: "Uji Spirometri / Inhalasi",
            detail:
              "Pengukuran fungsi paru objektif atau terapi nebulisasi sesuai indikasi medis yang dijamin program.",
          },
        ],
      },
      {
        stageTitle: "TAHAP TINDAK LANJUT",
        stageSummary: "Edukasi terapi obat hingga penjadwalan kontrol berikutnya",
        steps: [
          {
            index: "07",
            title: "Evaluasi Hasil Bersama",
            detail:
              "Dokter membacakan hasil penunjang di hari yang sama dan menjelaskan langkah terapi yang jelas.",
          },
          {
            index: "08",
            title: "Farmasi & Teknik Inhaler",
            detail:
              "Pengambilan obat atau OAT beserta demonstrasi pemakaian inhaler yang benar oleh apoteker.",
          },
          {
            index: "09",
            title: "Surat Kontrol / Rujuk Balik",
            detail:
              "Penerbitan jadwal kontrol berikutnya atau surat rujuk balik ke FKTP saat kondisi sudah stabil.",
          },
        ],
      },
    ],
  },
  umum: {
    label: "Pasien Umum / Asuransi Mandiri",
    subtitle: "Alur cepat satu pintu tanpa syarat surat rujukan FKTP",
    documents: [
      "KTP / Paspor / Kartu Identitas yang berlaku",
      "Ringkasan pemeriksaan atau foto toraks sebelumnya (jika ada)",
      "Surat pengantar instansi (khusus paket MCU Respirasi korporasi)",
    ],
    stages: [
      {
        stageTitle: "TAHAP PENDAFTARAN",
        stageSummary: "Reservasi langsung sesuai dokter dan sesi yang dipilih",
        steps: [
          {
            index: "01",
            title: "Pilih Dokter & Sesi",
            detail:
              "Kirim formulir reservasi online dan terima kode booking untuk konfirmasi langsung ke WhatsApp resmi.",
          },
          {
            index: "02",
            title: "Registrasi Ekspres",
            detail:
              "Tunjukkan kode booking di meja atrium untuk aktivasi rekam medis tanpa menunggu proses rujukan.",
          },
          {
            index: "03",
            title: "Skrining Awal & Saturasi",
            detail:
              "Pemeriksaan tanda vital dasar, tinggi/berat badan, dan skrining gejala pernapasan dalam 5 menit.",
          },
        ],
      },
      {
        stageTitle: "TAHAP PEMERIKSAAN",
        stageSummary: "Evaluasi spesialis dan paket penunjang di hari yang sama",
        steps: [
          {
            index: "04",
            title: "Konsultasi Tanpa Tergesa",
            detail:
              "Diskusi mendalam bersama dokter spesialis paru meliputi riwayat keluhan, alergi, dan paparan kerja.",
          },
          {
            index: "05",
            title: "Diagnostik Satu Kunjungan",
            detail:
              "Foto toraks digital, spirometri, tes CO napas, atau pemeriksaan dahak diselesaikan dalam satu atap.",
          },
          {
            index: "06",
            title: "Transparansi Estimasi Biaya",
            detail:
              "Rincian biaya tindakan penunjang dijelaskan di awal sebelum pemeriksaan lanjutan dijalankan.",
          },
        ],
      },
      {
        stageTitle: "TAHAP TINDAK LANJUT",
        stageSummary: "Penyerahan hasil lengkap dan akses konsultasi kontrol",
        steps: [
          {
            index: "07",
            title: "Ringkasan Medis & Sertifikat",
            detail:
              "Pasien menerima salinan hasil baca radiologi, kurva spirometri, atau sertifikat kelaikan paru.",
          },
          {
            index: "08",
            title: "Konseling Farmasi & Gizi",
            detail:
              "Penyiapan obat paru, panduan berhenti merokok, serta tips pemulihan nutrisi di rumah.",
          },
          {
            index: "09",
            title: "Pemantauan Berkala",
            detail:
              "Pengingat jadwal kontrol ulang atau pemantauan lanjutan melalui kanal WhatsApp resmi klinik.",
          },
        ],
      },
    ],
  },
};
