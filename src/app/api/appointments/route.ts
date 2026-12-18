import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import * as z from "zod";
import { DOCTORS } from "@/data/doctors";
import { CLINIC_SERVICES } from "@/data/services";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { appointmentSchema } from "@/lib/validation";
import { buildClinicWhatsAppUrl } from "@/lib/whatsapp";

const MAX_BODY_BYTES = 16 * 1024;

function createBookingCode(): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const randomPart = randomBytes(2).toString("hex").toUpperCase();
  return `BKPM-${datePart}-${randomPart}`;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Format permintaan harus berupa JSON." },
        { status: 415 },
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Ukuran payload terlalu besar." },
        { status: 413 },
      );
    }

    const clientIp = getClientIp(request.headers);
    const rate = checkRateLimit(`appointments:${clientIp}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Terlalu banyak permintaan reservasi dalam waktu singkat. Silakan coba lagi beberapa menit lagi.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        },
      );
    }

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Data JSON tidak dapat dibaca." },
        { status: 400 },
      );
    }

    const parsed = appointmentSchema.safeParse(payload);
    if (!parsed.success) {
      const flattened = z.flattenError(parsed.error);
      if (flattened.fieldErrors.website?.length) {
        return NextResponse.json(
          { error: "Permintaan ditolak oleh verifikasi keamanan." },
          { status: 400 },
        );
      }

      return NextResponse.json(
        {
          error: "Mohon periksa kembali isian formulir Anda.",
          fieldErrors: flattened.fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const service = CLINIC_SERVICES.find((item) => item.slug === data.serviceSlug);
    if (!service) {
      return NextResponse.json(
        {
          error: "Layanan tujuan tidak ditemukan.",
          fieldErrors: { serviceSlug: ["Pilih layanan yang tersedia."] },
        },
        { status: 400 },
      );
    }

    const selectedDoctor =
      data.doctorId === "any"
        ? null
        : DOCTORS.find((doc) => doc.id === data.doctorId);

    if (data.doctorId !== "any" && !selectedDoctor) {
      return NextResponse.json(
        {
          error: "Dokter yang dipilih tidak ditemukan.",
          fieldErrors: { doctorId: ["Pilih dokter yang tersedia."] },
        },
        { status: 400 },
      );
    }

    if (
      data.patientType === "bpjs" &&
      data.bpjsNumber &&
      !/^[0-9]{13}$/.test(data.bpjsNumber.replace(/\s+/g, ""))
    ) {
      return NextResponse.json(
        {
          error: "Nomor kartu BPJS Kesehatan terdiri dari 13 digit angka.",
          fieldErrors: {
            bpjsNumber: ["Masukkan 13 digit nomor kartu BPJS atau kosongkan jika belum dibawa."],
          },
        },
        { status: 400 },
      );
    }

    const bookingCode = createBookingCode();
    const doctorName = selectedDoctor
      ? selectedDoctor.name
      : "Dokter Spesialis Paru Bertugas";

    const summary = {
      bookingCode,
      patientType: data.patientType,
      serviceTitle: service.title,
      doctorName,
      preferredDate: data.preferredDate,
      session: data.session,
      fullName: data.fullName,
      phone: data.phone,
      bpjsNumber: data.bpjsNumber,
      notes: data.notes,
    };

    const whatsappUrl = buildClinicWhatsAppUrl(summary);

    return NextResponse.json(
      {
        message: "Pra-reservasi Anda berhasil dicatat.",
        bookingCode,
        summary,
        whatsappUrl,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Terjadi kendala saat memproses reservasi. Silakan coba kembali." },
      { status: 500 },
    );
  }
}
