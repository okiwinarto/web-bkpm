"use client";

import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { DOCTORS, type DoctorProfile } from "@/data/doctors";

export function DoctorsGallerySection() {
  const [activeDoctor, setActiveDoctor] = useState<DoctorProfile | null>(null);

  useEffect(() => {
    if (!activeDoctor) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDoctor(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoctor]);

  return (
    <section
      id="dokter"
      aria-labelledby="doctors-heading"
      className="bg-canvas py-14 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2
              id="doctors-heading"
              className="font-display text-2xl font-normal text-olive sm:text-3xl md:text-[2.125rem]"
            >
              Tim Dokter Spesialis Paru
            </h2>
            <p className="max-w-[46ch] text-sm leading-[1.7] text-ink/80">
              Potret tim dokter spesialis paru dan konsultan respirasi yang mendampingi konsultasi klinis Anda setiap hari.
            </p>
          </div>

          {/* Grid Asimetris Potret Monokrom (Indeks genap diturunkan md:mt-16 mengikuti irama BWB People) */}
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {DOCTORS.map((doctor, index) => (
              <div
                key={doctor.id}
                className={index % 2 === 1 ? "lg:mt-16" : ""}
              >
                <button
                  type="button"
                  onClick={() => setActiveDoctor(doctor)}
                  className="group block w-full text-left focus-visible:outline-ochre"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-warm">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover grayscale contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3 border-t border-olive/20 pt-3">
                    <div>
                      <h3 className="font-display text-base font-medium text-olive transition-colors group-hover:text-ink">
                        {doctor.name}
                      </h3>
                      <p className="mt-1 text-sm text-ink/80">{doctor.role}</p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-olive transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Panel Detail Profil Dokter (Sudut 0px, Fokus Jelas) */}
      {activeDoctor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-doctor-name"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveDoctor(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-canvas p-6 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveDoctor(null)}
              aria-label="Tutup profil dokter"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center border border-olive/25 text-olive transition-colors hover:bg-olive hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-warm">
                  <Image
                    src={activeDoctor.image}
                    alt={activeDoctor.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover grayscale contrast-[1.06]"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                <h3
                  id="modal-doctor-name"
                  className="font-display pr-10 text-2xl font-normal text-olive"
                >
                  {activeDoctor.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink">
                  {activeDoctor.role}
                </p>
                <p className="tabular-nums mt-2 text-xs tracking-wide text-sage uppercase">
                  {activeDoctor.strCode} · Pengalaman {activeDoctor.experienceYears} Tahun
                </p>

                <p className="mt-5 text-sm leading-[1.75] text-ink/90">
                  {activeDoctor.bio}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink/75">
                  <strong className="font-semibold text-olive">Pendidikan:</strong>{" "}
                  {activeDoctor.education}
                </p>

                <div className="mt-6 border-t border-olive/15 pt-5">
                  <h4 className="font-display text-xs font-medium tracking-[0.12em] text-olive uppercase">
                    Jadwal Praktik Mingguan
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {activeDoctor.schedules.map((slot) => (
                      <li
                        key={slot.id}
                        className="flex flex-wrap items-center justify-between gap-2 border-b border-olive/10 pb-2"
                      >
                        <span className="font-medium text-ink">
                          {slot.day} · {slot.poliName}
                        </span>
                        <span className="tabular-nums text-xs text-olive">
                          {slot.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={`/reservasi?dokter=${activeDoctor.id}`}
                    className="bg-olive px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
                  >
                    Buat Janji dengan Dokter Ini
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveDoctor(null)}
                    className="border border-olive/35 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-olive uppercase transition-colors hover:border-olive"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
