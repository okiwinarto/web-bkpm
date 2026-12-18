"use client";

import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { DAYS_ORDER, DOCTORS, type DayOfWeek } from "@/data/doctors";
import { FEATURED_SERVICES } from "@/data/services";

interface DoctorScheduleWidgetProps {
  id?: string;
  enableSearch?: boolean;
  heading?: string;
}

interface FlatScheduleRow {
  slotId: string;
  doctorId: string;
  doctorName: string;
  doctorRole: string;
  poliSlug: string;
  poliName: string;
  day: DayOfWeek;
  session: "Pagi" | "Siang" | "Sore";
  time: string;
  acceptsBpjs: boolean;
}

export function DoctorScheduleWidget({
  id = "jadwal",
  enableSearch = false,
  heading = "Jadwal Praktik Dokter Spesialis Paru",
}: DoctorScheduleWidgetProps) {
  const [selectedPoli, setSelectedPoli] = useState<string>("all");
  const [selectedDay, setSelectedDay] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const rows = useMemo<FlatScheduleRow[]>(() => {
    const flattened: FlatScheduleRow[] = [];
    for (const doctor of DOCTORS) {
      for (const slot of doctor.schedules) {
        flattened.push({
          slotId: slot.id,
          doctorId: doctor.id,
          doctorName: doctor.name,
          doctorRole: doctor.role,
          poliSlug: slot.poliSlug,
          poliName: slot.poliName,
          day: slot.day,
          session: slot.session,
          time: slot.time,
          acceptsBpjs: slot.acceptsBpjs,
        });
      }
    }
    flattened.sort(
      (a, b) => DAYS_ORDER.indexOf(a.day) - DAYS_ORDER.indexOf(b.day),
    );
    return flattened;
  }, []);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((row) => {
      if (selectedPoli !== "all" && row.poliSlug !== selectedPoli) return false;
      if (selectedDay !== "all" && row.day !== selectedDay) return false;
      if (
        q &&
        !row.doctorName.toLowerCase().includes(q) &&
        !row.poliName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [rows, selectedPoli, selectedDay, searchQuery]);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-olive/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <h2
                id={`${id}-heading`}
                className="font-display text-2xl leading-[1.35] font-normal text-olive sm:text-3xl md:text-[2.125rem]"
              >
                {heading}
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-ink/85">
                Saring berdasarkan poliklinik atau hari kunjungan untuk memesan sesi konsultasi yang paling sesuai.
              </p>
            </div>
            {!enableSearch && (
              <Link
                href="/jadwal-dokter"
                className="inline-flex shrink-0 items-center gap-2 border border-olive px-5 py-3 text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive hover:text-white"
              >
                Jadwal Lengkap & Pencarian
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          {/* Kontrol Filter */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
            {enableSearch && (
              <div className="md:col-span-4">
                <label
                  htmlFor="schedule-search"
                  className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
                >
                  Cari Dokter atau Poli
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-olive/60"
                    aria-hidden="true"
                  />
                  <input
                    id="schedule-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Contoh: dr. Hendra atau Asma"
                    className="h-11 w-full border border-olive/30 bg-canvas pr-4 pl-10 text-sm text-ink placeholder:text-sage focus:border-olive focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className={enableSearch ? "md:col-span-4" : "md:col-span-6"}>
              <label
                htmlFor={`${id}-poli-filter`}
                className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
              >
                Filter Poliklinik / Layanan
              </label>
              <select
                id={`${id}-poli-filter`}
                value={selectedPoli}
                onChange={(e) => setSelectedPoli(e.target.value)}
                className="h-11 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink focus:border-olive focus:outline-none"
              >
                <option value="all">Semua Layanan Spesialis Paru</option>
                {FEATURED_SERVICES.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <div className={enableSearch ? "md:col-span-4" : "md:col-span-6"}>
              <label
                htmlFor={`${id}-day-filter`}
                className="mb-2 block text-xs font-semibold tracking-[0.1em] text-olive uppercase"
              >
                Filter Hari Praktik
              </label>
              <select
                id={`${id}-day-filter`}
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="h-11 w-full border border-olive/30 bg-canvas px-4 text-sm text-ink focus:border-olive focus:outline-none"
              >
                <option value="all">Semua Hari (Senin – Sabtu)</option>
                {DAYS_ORDER.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Daftar Jadwal */}
          {filteredRows.length === 0 ? (
            <div className="mt-8 border border-olive/20 bg-surface-warm p-10 text-center">
              <p className="font-display text-lg text-olive">
                Tidak ada jadwal praktik yang cocok dengan filter Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedPoli("all");
                  setSelectedDay("all");
                  setSearchQuery("");
                }}
                className="mt-4 border border-olive px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-olive uppercase transition-colors hover:bg-olive hover:text-white"
              >
                Tampilkan Semua Jadwal
              </button>
            </div>
          ) : (
            <div className="mt-8 divide-y divide-olive/15 border-t border-b border-olive/20">
              {filteredRows.map((row) => (
                <div
                  key={row.slotId}
                  className="grid grid-cols-1 items-center gap-4 py-5 transition-colors hover:bg-surface-warm/70 md:grid-cols-12 md:px-4"
                >
                  <div className="md:col-span-2">
                    <span className="font-display text-sm font-medium text-olive">
                      {row.day}
                    </span>
                    <span className="mt-0.5 block text-xs tracking-wide text-sage uppercase">
                      Sesi {row.session}
                    </span>
                  </div>

                  <div className="md:col-span-3">
                    <span className="tabular-nums text-sm font-semibold text-ink">
                      {row.time}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <p className="font-display text-base font-medium text-olive">
                      {row.doctorName}
                    </p>
                    <p className="mt-0.5 text-sm text-ink/80">{row.poliName}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                    <span
                      className={`px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase ${
                        row.acceptsBpjs
                          ? "border border-olive/35 bg-surface-warm text-olive"
                          : "border border-ochre/60 bg-canvas text-ink"
                      }`}
                    >
                      {row.acceptsBpjs ? "BPJS & Umum" : "Pasien Umum"}
                    </span>
                    <Link
                      href={`/reservasi?poli=${row.poliSlug}&dokter=${row.doctorId}&sesi=${row.session}`}
                      className="bg-olive px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-olive-dark"
                    >
                      Daftar
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
