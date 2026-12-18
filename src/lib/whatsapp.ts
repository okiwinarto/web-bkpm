import { CLINIC_INFO } from "@/data/clinic";

export interface BookingSummary {
  bookingCode: string;
  patientType: "bpjs" | "umum";
  serviceTitle: string;
  doctorName: string;
  preferredDate: string;
  session: "Pagi" | "Siang" | "Sore";
  fullName: string;
  phone: string;
  bpjsNumber?: string;
  notes?: string;
}

export function buildClinicWhatsAppUrl(summary: BookingSummary): string {
  const lines = [
    `Halo Admisi Klinik Utama BKPM,`,
    `Saya ingin mengonfirmasi pra-reservasi janji temu:`,
    `- Kode Booking: ${summary.bookingCode}`,
    `- Nama Pasien: ${summary.fullName}`,
    `- Kepesertaan: ${summary.patientType === "bpjs" ? "BPJS Kesehatan" : "Pasien Umum"}`,
    `- Layanan Tujuan: ${summary.serviceTitle}`,
    `- Dokter: ${summary.doctorName}`,
    `- Tanggal & Sesi: ${summary.preferredDate} (${summary.session})`,
  ];

  if (summary.patientType === "bpjs" && summary.bpjsNumber) {
    lines.push(`- No. Kartu BPJS: ${summary.bpjsNumber}`);
  }
  if (summary.notes) {
    lines.push(`- Catatan Keluhan: ${summary.notes}`);
  }

  const encoded = encodeURIComponent(lines.join("\n"));
  const normalizedPhone = CLINIC_INFO.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${normalizedPhone}?text=${encoded}`;
}
