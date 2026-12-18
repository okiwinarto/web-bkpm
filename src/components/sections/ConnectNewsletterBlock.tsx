"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BkpmEmblem } from "@/components/icons/EditorialLineArt";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC_INFO } from "@/data/clinic";

export function ConnectNewsletterBlock() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, website }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error || "Gagal memproses pendaftaran buletin.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Terima kasih, alamat email Anda telah terdaftar untuk buletin BKPM.",
      );
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Koneksi terganggu. Silakan coba beberapa saat lagi.");
    }
  }

  return (
    <section id="kontak" aria-labelledby="connect-heading" className="bg-canvas py-10 md:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 md:px-10">
        <Reveal className="bg-olive px-6 py-14 text-white sm:px-12 md:px-16 md:py-20">
          {/* 3-Kolom Header Kontak & Informasi Klinik ala BWB Connect */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                id="connect-heading"
                className="font-display text-2xl leading-[1.35] font-normal text-white sm:text-3xl md:text-[2.125rem]"
              >
                Butuh informasi jadwal, rujukan BPJS, atau konsultasi awal?
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-[1.75] text-olive-tint">
                Tim admisi kami siap membantu menjelaskan kelengkapan rujukan, kesiapan pemeriksaan dahak/TCM, maupun jadwal dokter spesialis paru.
              </p>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-display text-xs font-medium tracking-[0.14em] text-olive-tint uppercase">
                KONTAK & JAM OPERASIONAL
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm text-white">
                <div>
                  <dt className="sr-only">Email Klinik</dt>
                  <dd>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="hover:underline"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Telepon Admisi</dt>
                  <dd className="tabular-nums">{CLINIC_INFO.phoneDisplay}</dd>
                </div>
                <div className="pt-2 text-xs leading-relaxed text-olive-tint">
                  <p>
                    {CLINIC_INFO.address.street}, {CLINIC_INFO.address.city}
                  </p>
                  {CLINIC_INFO.hours.map((item) => (
                    <p key={item.label} className="tabular-nums mt-1">
                      {item.label}: {item.value}
                    </p>
                  ))}
                </div>
              </dl>
            </div>

            <div className="flex flex-col items-start justify-between gap-6 lg:col-span-3 lg:items-end">
              <BkpmEmblem tone="light" className="h-20 w-20" />
              <Link
                href="/reservasi"
                className="bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive-tint"
              >
                Buat Janji Online
              </Link>
            </div>
          </div>

          {/* Kotak Buletin Edukasi Paru berbingkai hairline putih */}
          <div className="mt-14 border border-white/65 p-6 sm:p-10">
            <h3 className="font-display text-sm font-medium tracking-[0.14em] text-white uppercase">
              BULETIN EDUKASI PARU BKPM
            </h3>
            <p className="mt-2 max-w-[60ch] text-sm text-olive-tint">
              Dapatkan ringkasan informasi perubahan jadwal praktik, jadwal vaksinasi influenza/pneumonia, dan artikel pencegahan penyakit paru sebulan sekali.
            </p>

            <form onSubmit={handleSubmit} className="mt-6" noValidate>
              {/* Field jebakan bot (honeypot) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="newsletter-website">Situs Web</label>
                <input
                  id="newsletter-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Alamat Email
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Alamat Email Anda"
                    className="w-full border-b border-white/75 bg-transparent py-3 text-base text-white placeholder:text-olive-tint focus:border-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="shrink-0 bg-white px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive-tint disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? "MENGIRIM..." : "BERLANGGANAN"}
                </button>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-olive-tint">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-white"
                />
                <span>
                  Saya menyetujui{" "}
                  <Link
                    href="/privasi"
                    className="text-white underline hover:text-olive-tint"
                  >
                    Kebijakan Privasi Klinik Utama BKPM
                  </Link>{" "}
                  terkait pengiriman pembaruan informasi layanan kesehatan paru.
                </span>
              </label>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-4 text-sm font-medium ${
                    status === "error" ? "text-[#FAD2C8]" : "text-white"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
