import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FEATURED_SERVICES, SUPPORT_SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Layanan & Penunjang Diagnostik",
  description:
    "Daftar lengkap poliklinik spesialis paru, klinik TBC terpadu, layanan asma & PPOK, spirometri, radiologi digital, dan laboratorium TCM Klinik Utama BKPM.",
};

export default function ServicesDirectoryPage() {
  return (
    <div className="bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="max-w-3xl border-b border-olive/15 pb-10">
          <h1 className="font-display text-3xl leading-[1.2] font-normal text-olive sm:text-4xl md:text-5xl">
            Layanan Klinis & Diagnostik Paru
          </h1>
          <p className="mt-5 text-base leading-[1.75] text-ink/85 md:text-lg">
            Seluruh unit konsultasi dan penunjang bekerja terintegrasi dalam satu kompleks sehingga pasien memperoleh kepastian hasil dan terapi secara efisien.
          </p>
        </div>

        {/* Layanan Poliklinik Unggulan */}
        <section className="pt-14">
          <h2 className="font-display text-2xl font-normal text-olive">
            Poliklinik & Program Spesialis Paru
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/layanan/${service.slug}`}
                className="group flex flex-col justify-between border border-olive/20 bg-canvas p-7 transition-colors hover:border-olive hover:bg-surface-warm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm text-olive-muted">
                      {service.index}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-olive transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-olive">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-ink/85">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-olive/15 pt-4 text-xs text-sage">
                  <span>{service.coverage}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Unit Penunjang Diagnostik */}
        <section className="mt-16 bg-olive px-6 py-14 text-white sm:px-12">
          <h2 className="font-display text-2xl font-normal text-white">
            Unit Penunjang Diagnostik & Pemulihan
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SUPPORT_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/layanan/${service.slug}`}
                className="group flex flex-col justify-between border border-white/25 p-7 transition-colors hover:border-white hover:bg-olive-dark"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm text-olive-tint">
                      {service.index}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-olive-tint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-olive-tint">
                    {service.summary}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/20 pt-4 text-xs text-olive-tint">
                  {service.duration}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
