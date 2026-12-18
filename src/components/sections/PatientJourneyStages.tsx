"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { PATIENT_JOURNEYS, type PathwayKey } from "@/data/journey";

export function PatientJourneyStages() {
  const [pathway, setPathway] = useState<PathwayKey>("bpjs");
  const guide = PATIENT_JOURNEYS[pathway];

  return (
    <section
      id="alur-pelayanan"
      aria-labelledby="journey-heading"
      className="bg-canvas py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 border-b border-olive/15 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2
                id="journey-heading"
                className="font-display text-2xl leading-[1.35] font-normal text-olive sm:text-3xl md:text-[2.125rem]"
              >
                Alur Pelayanan 01–09
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-ink/85">
                {guide.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Pilih jalur kepesertaan pasien"
              className="inline-flex border border-olive bg-canvas p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={pathway === "bpjs"}
                onClick={() => setPathway("bpjs")}
                className={`px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  pathway === "bpjs"
                    ? "bg-olive text-white"
                    : "text-olive hover:bg-surface-warm"
                }`}
              >
                BPJS Kesehatan
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={pathway === "umum"}
                onClick={() => setPathway("umum")}
                className={`px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  pathway === "umum"
                    ? "bg-olive text-white"
                    : "text-olive hover:bg-surface-warm"
                }`}
              >
                Pasien Umum
              </button>
            </div>
          </div>

          {/* 3 Kolom Tahap Layanan — Selaras struktur 3×3 BWB Stages */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
            {guide.stages.map((stage) => (
              <div key={stage.stageTitle} className="flex flex-col">
                <div className="border-b border-olive pb-4">
                  <h3 className="font-display text-sm font-medium tracking-[0.1em] text-olive uppercase">
                    {stage.stageTitle}
                  </h3>
                  <p className="mt-2 text-sm text-ink/75">{stage.stageSummary}</p>
                </div>

                <ol className="mt-6 space-y-6">
                  {stage.steps.map((step) => (
                    <li key={step.index} className="flex gap-4">
                      <span className="font-display shrink-0 pt-0.5 text-sm font-normal text-olive-muted/80">
                        {step.index}
                      </span>
                      <div>
                        <h4 className="font-display text-base font-medium text-ink">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-[1.65] text-ink/80">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          {/* Ringkasan Dokumen yang Dibawa */}
          <div className="mt-14 flex flex-col justify-between gap-6 border border-olive/20 bg-surface-warm p-6 md:flex-row md:items-center md:p-8">
            <div>
              <h3 className="font-display text-sm font-medium tracking-[0.08em] text-olive uppercase">
                Kelengkapan Dokumen · {guide.label}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm text-ink/85">
                {guide.documents.map((doc) => (
                  <li key={doc} className="flex items-center gap-2">
                    <span
                      className="inline-block h-1.5 w-1.5 bg-ochre"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/reservasi?jenis=${pathway}`}
              className="shrink-0 bg-olive px-6 py-3.5 text-center text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
            >
              Mulai Pra-Reservasi
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
