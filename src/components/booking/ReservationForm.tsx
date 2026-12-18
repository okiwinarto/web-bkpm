"use client";

import { CheckCircle2, Copy, Printer } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { DOCTORS } from "@/data/doctors";
import { CLINIC_SERVICES } from "@/data/services";
import type { BookingSummary } from "@/lib/whatsapp";

interface ReservationFormProps {
  initialPatientType?: "bpjs" | "umum";
  initialServiceSlug?: string;
  initialDoctorId?: string;
  initialSession?: "Pagi" | "Siang" | "Sore";
  defaultDate: string;
}

interface AppointmentResponse {
  message?: string;
  bookingCode?: string;
  summary?: BookingSummary;
  whatsappUrl?: string;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

export function ReservationForm({
  initialPatientType = "bpjs",
  initialServiceSlug = CLINIC_SERVICES[0].slug,
  initialDoctorId = "any",
  initialSession = "Pagi",
  defaultDate,
}: ReservationFormProps) {
  const [patientType, setPatientType] = useState<"bpjs" | "umum">(
    initialPatientType,
  );
  const [serviceSlug, setServiceSlug] = useState(initialServiceSlug);
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [preferredDate, setPreferredDate] = useState(defaultDate);
  const [session, setSession] = useState<"Pagi" | "Siang" | "Sore">(
    initialSession,
  );
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [bpjsNumber, setBpjsNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Record<string, string[] | undefined>
  >({});
  const [result, setResult] = useState<AppointmentResponse | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientType,
          serviceSlug,
          doctorId,
          preferredDate,
          session,
          fullName,
          phone,
          bpjsNumber: patientType === "bpjs" ? bpjsNumber : "",
          notes,
          website,
        }),
      });

      const data = (await response.json()) as AppointmentResponse;
      if (!response.ok) {
        setErrorMsg(
          data.error || "Mohon periksa kembali kelengkapan formulir Anda.",
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitting(false);
        return;
      }

      setResult(data);
    } catch {
      setErrorMsg("Koneksi ke server terganggu. Silakan coba beberapa saat lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  if (result?.bookingCode && result.summary) {
    return (
      <div className="border border-olive bg-canvas p-8 sm:p-12">
        <div className="flex items-start gap-4 border-b border-olive/15 pb-6">
          <CheckCircle2
            className="mt-1 h-7 w-7 shrink-0 text-olive"
            aria-hidden="true"
          />
          <div>
            <p className="font-display text-xs font-medium tracking-[0.14em] text-olive uppercase">
              PRA-RESERVASI BERHASIL DICATAT
            </p>
            <h2 className="mt-2 font-display text-2xl font-normal text-ink sm:text-3xl">
              Kode Booking Anda:{" "}
              <span className="tabular-nums font-semibold text-olive">
                {result.bookingCode}
              </span>
            </h2>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-6 border-b border-olive/15 pb-8 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium tracking-wider text-sage uppercase">
              Nama Pasien
            </dt>
            <dd className="mt-1 text-base font-medium text-ink">
              {result.summary.fullName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-sage uppercase">
              Kepesertaan
            </dt>
            <dd className="mt-1 text-base font-medium text-ink">
              {result.summary.patientType === "bpjs"
                ? "BPJS Kesehatan"
                : "Pasien Umum"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-sage uppercase">
              Layanan / Poliklinik
            </dt>
            <dd className="mt-1 text-base font-medium text-olive">
              {result.summary.serviceTitle}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-sage uppercase">
              Dokter Tujuan
            </dt>
            <dd className="mt-1 text-base font-medium text-ink">
              {result.summary.doctorName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-sage uppercase">
              Jadwal Kunjungan
            </dt>
            <dd className="tabular-nums mt-1 text-base font-medium text-ink">
              {result.summary.preferredDate} · Sesi {result.summary.session}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-sage uppercase">
              Nomor WhatsApp Pasien
            </dt>
            <dd className="tabular-nums mt-1 text-base font-medium text-ink">
              {result.summary.phone}
            </dd>
          </div>
        </dl>

        <div className="mt-8 space-y-4">
          <p className="text-sm leading-relaxed text-ink/85">
            Tunjukkan kode booking di atas kepada petugas Atrium Registrasi atau klik tombol konfirmasi WhatsApp berikut agar antrean Anda divalidasi oleh tim admisi Klinik Utama BKPM.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {result.whatsappUrl && (
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-olive px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
              >
                Kirim Konfirmasi via WhatsApp
              </a>
            )}
            <button
              type="button"
              onClick={() => handleCopyCode(result.bookingCode!)}
              className="inline-flex items-center gap-2 border border-olive px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-olive uppercase transition-colors hover:bg-surface-warm"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              {copied ? "Kode Disalin" : "Salin Kode"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-olive/35 px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:border-olive"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Cetak Bukti
            </button>
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => setResult(null)}
              className="text-xs font-semibold tracking-wider text-olive underline uppercase hover:text-ink"
            >
              Buat Reservasi Lainnya
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-olive/20 bg-canvas p-6 sm:p-10"
    >
      {/* Honeypot anti-bot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="booking-website">Situs Web</label>
        <input
          id="booking-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Pilihan Jenis Pasien */}
      <fieldset>
        <legend className="text-xs font-semibold tracking-[0.12em] text-olive uppercase">
          1. Jalur Kepesertaan Pasien
        </legend>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setPatientType("bpjs")}
            className={`border p-4 text-left transition-colors ${
              patientType === "bpjs"
                ? "border-olive bg-olive text-white"
                : "border-olive/25 bg-canvas text-ink hover:border-olive"
            }`}
          >
            <span className="font-display block text-sm font-medium uppercase">
              BPJS Kesehatan
            </span>
            <span
              className={`mt-1 block text-xs ${
                patientType === "bpjs" ? "text-olive-tint" : "text-ink/75"
              }`}
            >
              Membawa rujukan aktif FKTP atau surat kontrol
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPatientType("umum")}
            className={`border p-4 text-left transition-colors ${
              patientType === "umum"
                ? "border-olive bg-olive text-white"
                : "border-olive/25 bg-canvas text-ink hover:border-olive"
            }`}
          >
            <span className="font-display block text-sm font-medium uppercase">
              Pasien Umum / Mandiri
            </span>
            <span
              className={`mt-1 block text-xs ${
                patientType === "umum" ? "text-olive-tint" : "text-ink/75"
              }`}
            >
              Konsultasi langsung atau MCU tanpa rujukan
            </span>
          </button>
        </div>
      </fieldset>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="serviceSlug"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
          >
            2. Layanan / Poliklinik Tujuan
          </label>
          <select
            id="serviceSlug"
            value={serviceSlug}
            onChange={(e) => setServiceSlug(e.target.value)}
            className="h-12 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink focus:border-olive focus:outline-none"
          >
            {CLINIC_SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
          {fieldErrors.serviceSlug?.[0] && (
            <p className="mt-1.5 text-xs text-red-700">
              {fieldErrors.serviceSlug[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="doctorId"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
          >
            3. Dokter Spesialis Paru
          </label>
          <select
            id="doctorId"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="h-12 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink focus:border-olive focus:outline-none"
          >
            <option value="any">Dokter Spesialis Paru Bertugas (Tercepat)</option>
            {DOCTORS.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name}
              </option>
            ))}
          </select>
          {fieldErrors.doctorId?.[0] && (
            <p className="mt-1.5 text-xs text-red-700">
              {fieldErrors.doctorId[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="preferredDate"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
          >
            4. Tanggal Rencana Kunjungan
          </label>
          <input
            id="preferredDate"
            type="date"
            min={defaultDate}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            required
            className="tabular-nums h-12 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink focus:border-olive focus:outline-none"
          />
          {fieldErrors.preferredDate?.[0] && (
            <p className="mt-1.5 text-xs text-red-700">
              {fieldErrors.preferredDate[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="session"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
          >
            5. Pilihan Sesi
          </label>
          <select
            id="session"
            value={session}
            onChange={(e) =>
              setSession(e.target.value as "Pagi" | "Siang" | "Sore")
            }
            className="h-12 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink focus:border-olive focus:outline-none"
          >
            <option value="Pagi">Sesi Pagi (08:00 – 12:00 WIB)</option>
            <option value="Siang">Sesi Siang (13:00 – 16:30 WIB)</option>
            <option value="Sore">Sesi Sore (16:00 – 19:30 WIB)</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-olive/15 pt-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
          >
            Nama Lengkap Pasien (sesuai KTP)
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Contoh: Ahmad Budiman"
            className="h-12 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink placeholder:text-sage focus:border-olive focus:outline-none"
          />
          {fieldErrors.fullName?.[0] && (
            <p className="mt-1.5 text-xs text-red-700">
              {fieldErrors.fullName[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
          >
            Nomor WhatsApp / Telepon Aktif
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Contoh: 081234567890"
            className="tabular-nums h-12 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink placeholder:text-sage focus:border-olive focus:outline-none"
          />
          {fieldErrors.phone?.[0] && (
            <p className="mt-1.5 text-xs text-red-700">
              {fieldErrors.phone[0]}
            </p>
          )}
        </div>

        {patientType === "bpjs" && (
          <div className="sm:col-span-2">
            <label
              htmlFor="bpjsNumber"
              className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
            >
              Nomor Kartu BPJS Kesehatan (13 Digit · Opsional)
            </label>
            <input
              id="bpjsNumber"
              type="text"
              inputMode="numeric"
              value={bpjsNumber}
              onChange={(e) => setBpjsNumber(e.target.value)}
              placeholder="Contoh: 0001234567890"
              className="tabular-nums h-12 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink placeholder:text-sage focus:border-olive focus:outline-none"
            />
            {fieldErrors.bpjsNumber?.[0] && (
              <p className="mt-1.5 text-xs text-red-700">
                {fieldErrors.bpjsNumber[0]}
              </p>
            )}
          </div>
        )}

        <div className="sm:col-span-2">
          <label
            htmlFor="notes"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
          >
            Keluhan Singkat atau Keperluan Pemeriksaan (Opsional)
          </label>
          <textarea
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: Batuk berdahak 3 minggu / kontrol rutin asma / permintaan MCU respirasi."
            className="w-full border border-olive/30 bg-canvas p-4 text-sm text-ink placeholder:text-sage focus:border-olive focus:outline-none"
          />
          {fieldErrors.notes?.[0] && (
            <p className="mt-1.5 text-xs text-red-700">
              {fieldErrors.notes[0]}
            </p>
          )}
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mt-6 border border-red-700/40 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {errorMsg}
        </div>
      )}

      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-olive/15 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-ink/75">
          Dengan mengirim formulir ini, Anda menyetujui{" "}
          <Link href="/privasi" className="text-olive underline">
            Kebijakan Privasi
          </Link>{" "}
          pengelolaan data pendaftaran pasien.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="shrink-0 bg-olive px-8 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "MEMPROSES RESERVASI..." : "TERBITKAN KODE BOOKING"}
        </button>
      </div>
    </form>
  );
}
