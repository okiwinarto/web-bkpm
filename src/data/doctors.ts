export type DayOfWeek =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu";

export interface ScheduleSlot {
  id: string;
  poliSlug: string;
  poliName: string;
  day: DayOfWeek;
  session: "Pagi" | "Siang" | "Sore";
  time: string;
  acceptsBpjs: boolean;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  subspecialty: string;
  image: string;
  strCode: string;
  experienceYears: number;
  education: string;
  languages: string[];
  bio: string;
  schedules: ScheduleSlot[];
}

export const DAYS_ORDER: DayOfWeek[] = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-hendra-wijaya",
    name: "dr. Hendra Wijaya, Sp.P(K)",
    role: "Kepala Medis & Konsultan Infeksi Paru",
    subspecialty: "Infeksi Paru & Tuberkulosis Kompleks",
    image: "/images/doctor-1.jpg",
    strCode: "STR-3311402202918",
    experienceYears: 18,
    education: "Fakultas Kedokteran Universitas Diponegoro · Konsultan Infeksi PDPI",
    languages: ["Bahasa Indonesia", "English"],
    bio: "Memimpin tata laksana infeksi saluran napas bawah dan program pengendalian tuberkulosis sensitif maupun resisten obat. Dikenal karena pendekatan edukasi yang tenang dan terstruktur bagi pasien serta keluarga.",
    schedules: [
      {
        id: "hw-senin-pagi",
        poliSlug: "poli-spesialis-paru",
        poliName: "Poli Spesialis Paru",
        day: "Senin",
        session: "Pagi",
        time: "08:00 – 12:00 WIB",
        acceptsBpjs: true,
      },
      {
        id: "hw-selasa-pagi",
        poliSlug: "klinik-tuberkulosis-terpadu",
        poliName: "Klinik TBC Terpadu",
        day: "Selasa",
        session: "Pagi",
        time: "08:00 – 12:00 WIB",
        acceptsBpjs: true,
      },
      {
        id: "hw-kamis-pagi",
        poliSlug: "poli-spesialis-paru",
        poliName: "Poli Spesialis Paru",
        day: "Kamis",
        session: "Pagi",
        time: "08:00 – 12:00 WIB",
        acceptsBpjs: true,
      },
      {
        id: "hw-jumat-siang",
        poliSlug: "klinik-tuberkulosis-terpadu",
        poliName: "Klinik TBC Terpadu",
        day: "Jumat",
        session: "Siang",
        time: "13:00 – 16:00 WIB",
        acceptsBpjs: true,
      },
    ],
  },
  {
    id: "dr-siti-rahmawati",
    name: "dr. Siti Rahmawati, Sp.P",
    role: "Dokter Spesialis Paru · Asma & PPOK",
    subspecialty: "Asma Bronkial, PPOK & Uji Faal Paru",
    image: "/images/doctor-2.jpg",
    strCode: "STR-3321402198441",
    experienceYears: 12,
    education: "Fakultas Kedokteran Universitas Indonesia · Spesialis Pulmonologi",
    languages: ["Bahasa Indonesia", "English"],
    bio: "Berfokus pada manajemen asma jangka panjang, PPOK, serta interpretasi uji faal paru spirometri. Mendampingi pasien menyusun Asthma Action Plan yang praktis untuk kehidupan sehari-hari.",
    schedules: [
      {
        id: "sr-senin-siang",
        poliSlug: "layanan-asma-dan-ppok",
        poliName: "Layanan Asma & PPOK",
        day: "Senin",
        session: "Siang",
        time: "13:00 – 17:00 WIB",
        acceptsBpjs: true,
      },
      {
        id: "sr-rabu-pagi",
        poliSlug: "uji-faal-paru-spirometri",
        poliName: "Uji Faal Paru",
        day: "Rabu",
        session: "Pagi",
        time: "08:00 – 12:00 WIB",
        acceptsBpjs: true,
      },
      {
        id: "sr-kamis-siang",
        poliSlug: "layanan-asma-dan-ppok",
        poliName: "Layanan Asma & PPOK",
        day: "Kamis",
        session: "Siang",
        time: "13:00 – 17:00 WIB",
        acceptsBpjs: true,
      },
      {
        id: "sr-sabtu-pagi",
        poliSlug: "poli-spesialis-paru",
        poliName: "Poli Spesialis Paru",
        day: "Sabtu",
        session: "Pagi",
        time: "08:00 – 12:30 WIB",
        acceptsBpjs: true,
      },
    ],
  },
  {
    id: "dr-budi-santoso",
    name: "dr. Budi Santoso, Sp.P, FISR",
    role: "Dokter Spesialis Paru · Kerja & MCU",
    subspecialty: "Paru Kerja, Lingkungan & Diagnostik Radiologi",
    image: "/images/doctor-3.jpg",
    strCode: "STR-3311402187230",
    experienceYears: 14,
    education: "Fakultas Kedokteran Universitas Airlangga · Fellow Indonesian Society of Respirology",
    languages: ["Bahasa Indonesia", "English"],
    bio: "Ahli dalam evaluasi gangguan paru akibat paparan debu industri, polusi perkotaan, serta sertifikasi kelaikan kerja respirasi. Turut mengawasi kendali mutu radiologi toraks digital klinik.",
    schedules: [
      {
        id: "bs-selasa-siang",
        poliSlug: "medical-check-up-respirasi",
        poliName: "MCU Respirasi",
        day: "Selasa",
        session: "Siang",
        time: "13:00 – 16:30 WIB",
        acceptsBpjs: false,
      },
      {
        id: "bs-rabu-sore",
        poliSlug: "poli-spesialis-paru",
        poliName: "Poli Spesialis Paru",
        day: "Rabu",
        session: "Sore",
        time: "16:00 – 19:30 WIB",
        acceptsBpjs: true,
      },
      {
        id: "bs-jumat-pagi",
        poliSlug: "medical-check-up-respirasi",
        poliName: "MCU Respirasi",
        day: "Jumat",
        session: "Pagi",
        time: "08:00 – 11:30 WIB",
        acceptsBpjs: false,
      },
      {
        id: "bs-sabtu-siang",
        poliSlug: "klinik-tuberkulosis-terpadu",
        poliName: "Klinik TBC Terpadu",
        day: "Sabtu",
        session: "Siang",
        time: "11:00 – 14:30 WIB",
        acceptsBpjs: true,
      },
    ],
  },
  {
    id: "dr-nadia-kusuma",
    name: "dr. Nadia Kusuma, Sp.P",
    role: "Dokter Spesialis Paru · Rehabilitasi & UBM",
    subspecialty: "Klinik Berhenti Merokok & Rehabilitasi Paru",
    image: "/images/doctor-4.jpg",
    strCode: "STR-3321402210562",
    experienceYears: 9,
    education: "Fakultas Kedokteran Universitas Gadjah Mada · Sertifikasi Konseling UBM",
    languages: ["Bahasa Indonesia", "English"],
    bio: "Memimpin program Klinik Berhenti Merokok (UBM) dan rehabilitasi paru pasca-penyakit kronis. Menggabungkan pendekatan empatik berbasis bukti untuk membantu pasien memulihkan daya tahan napas.",
    schedules: [
      {
        id: "nk-senin-sore",
        poliSlug: "berhenti-merokok",
        poliName: "Klinik Berhenti Merokok",
        day: "Senin",
        session: "Sore",
        time: "16:00 – 19:30 WIB",
        acceptsBpjs: false,
      },
      {
        id: "nk-selasa-sore",
        poliSlug: "poli-spesialis-paru",
        poliName: "Poli Spesialis Paru",
        day: "Selasa",
        session: "Sore",
        time: "16:00 – 19:30 WIB",
        acceptsBpjs: true,
      },
      {
        id: "nk-kamis-sore",
        poliSlug: "berhenti-merokok",
        poliName: "Klinik Berhenti Merokok",
        day: "Kamis",
        session: "Sore",
        time: "16:00 – 19:30 WIB",
        acceptsBpjs: false,
      },
      {
        id: "nk-jumat-pagi",
        poliSlug: "layanan-asma-dan-ppok",
        poliName: "Layanan Asma & PPOK",
        day: "Jumat",
        session: "Pagi",
        time: "08:00 – 12:00 WIB",
        acceptsBpjs: true,
      },
    ],
  },
];

export function getDoctorById(id: string): DoctorProfile | undefined {
  return DOCTORS.find((doc) => doc.id === id);
}
