"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC_INFO, CLINIC_ZONES } from "@/data/clinic";

export function ClinicZoneMapSection() {
  const [activeId, setActiveId] = useState<string>(CLINIC_ZONES[0].id);
  const activeZone =
    CLINIC_ZONES.find((zone) => zone.id === activeId) ?? CLINIC_ZONES[0];

  return (
    <section
      id="lokasi"
      aria-labelledby="locations-heading"
      className="bg-canvas py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2
              id="locations-heading"
              className="font-display text-2xl font-normal text-olive sm:text-3xl md:text-[2.125rem]"
            >
              Zonasi & Lokasi Klinik BKPM
            </h2>
            <p className="max-w-[46ch] text-sm leading-[1.7] text-ink/80">
              Tata letak ruangan memisahkan zona registrasi umum, poliklinik, radiologi digital, dan laboratorium TCM demi keamanan udara bagi setiap pengunjung.
            </p>
          </div>

          {/* Denah Skematik #485542 Interaktif (Inspirasi peta siluet BWB) */}
          <div className="mt-10 grid grid-cols-1 gap-8 border border-olive/15 bg-surface-warm p-5 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <svg
                viewBox="0 0 880 390"
                role="img"
                aria-label="Denah interaktif enam zona pelayanan Klinik Utama BKPM"
                className="h-auto w-full bg-canvas"
              >
                {/* Lapisan massa bangunan #485542 */}
                <path
                  d="M90 70 H350 V180 H500 V90 H780 V320 H530 V245 H485 V340 H155 V250 H90 Z"
                  fill="#485542"
                />
                {/* Garis koridor arsitektural */}
                <path
                  d="M155 180 H760 M350 90 V320 M530 110 V245"
                  stroke="#DCE2D9"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Label sayap gedung minimal */}
                <text
                  x="112"
                  y="102"
                  fill="#DCE2D9"
                  fontSize="11"
                  letterSpacing="2"
                  className="font-display uppercase"
                >
                  SAYAP TIMUR
                </text>
                <text
                  x="555"
                  y="120"
                  fill="#DCE2D9"
                  fontSize="11"
                  letterSpacing="2"
                  className="font-display uppercase"
                >
                  SAYAP BARAT & PAVILIUN TCM
                </text>

                {/* Pin Zona Interaktif */}
                {CLINIC_ZONES.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  const pinFill = zone.priority ? "#B88A44" : "#FFFFFF";
                  return (
                    <g
                      key={zone.id}
                      transform={`translate(${zone.x}, ${zone.y})`}
                      className="cursor-pointer"
                      onClick={() => setActiveId(zone.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(zone.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Pilih zona ${zone.index} ${zone.name}`}
                      aria-pressed={isActive}
                    >
                      {isActive && (
                        <circle
                          r="24"
                          fill="none"
                          stroke="#B88A44"
                          strokeWidth="1.5"
                          strokeOpacity="0.9"
                        />
                      )}
                      <circle
                        r={isActive ? "15" : "12"}
                        fill={pinFill}
                        stroke="#181818"
                        strokeWidth={isActive ? "1.5" : "0.75"}
                      />
                      <text
                        y="4"
                        textAnchor="middle"
                        fill="#181818"
                        fontSize="10"
                        fontWeight="600"
                        className="font-display select-none"
                      >
                        {zone.index}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Panel Informasi Zona Terpilih + Alamat Klinik */}
            <div className="flex flex-col justify-between bg-canvas p-6 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-olive/15 pb-3">
                  <span className="font-display shrink-0 whitespace-nowrap text-sm font-normal text-olive-muted">
                    ZONA {activeZone.index}
                  </span>
                  <span className="text-right text-xs font-medium tracking-wider text-sage uppercase">
                    {activeZone.wing} · {activeZone.floor}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-medium text-olive">
                  {activeZone.name}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-ink/85">
                  {activeZone.description}
                </p>
              </div>

              <div className="mt-8 border-t border-olive/15 pt-5">
                <div className="flex items-start gap-2.5 text-sm text-ink">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-olive"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-olive">
                      {CLINIC_INFO.address.street}
                    </p>
                    <p className="text-xs text-ink/75">
                      {CLINIC_INFO.address.city}, {CLINIC_INFO.address.province}{" "}
                      {CLINIC_INFO.address.postalCode}
                    </p>
                  </div>
                </div>
                <a
                  href={CLINIC_INFO.address.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block border border-olive px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-olive uppercase transition-colors hover:bg-olive hover:text-white"
                >
                  Buka Rute Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Indeks Zona 01–06 Responsif Tanpa Tumpang Tindih */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CLINIC_ZONES.map((zone) => {
              const isActive = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveId(zone.id)}
                  className={`border-t-2 pt-3 text-left transition-colors ${
                    isActive
                      ? "border-olive text-ink"
                      : "border-olive/20 text-ink/70 hover:border-olive/60 hover:text-ink"
                  }`}
                >
                  <span className="font-display block text-xs text-olive-muted">
                    {zone.index}
                  </span>
                  <span className="mt-1 block font-display text-sm font-medium text-olive">
                    {zone.name}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
