import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOCTORS } from "@/data/doctors";
import { CLINIC_SERVICES, getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  return CLINIC_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Layanan Tidak Ditemukan" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedDoctors = DOCTORS.filter((doc) =>
    service.recommendedDoctorIds.includes(doc.id),
  );

  return (
    <div className="bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Link
          href="/layanan"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-olive uppercase hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Katalog Layanan
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-3xl leading-[1.2] font-normal text-olive sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-[65ch] text-base leading-[1.8] text-ink/90 md:text-lg">
              {service.leadDescription}
            </p>

            <div className="mt-10 border-t border-olive/15 pt-8">
              <h2 className="font-display text-xl font-normal text-olive">
                Alur & Prosedur Pemeriksaan
              </h2>
              <ol className="mt-5 space-y-4">
                {service.procedures.map((step, idx) => (
                  <li
                    key={step}
                    className="flex gap-4 border-b border-olive/10 pb-4 text-sm leading-[1.7] text-ink/85"
                  >
                    <span className="font-display text-olive-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 border border-olive/20 bg-surface-warm p-7">
              <h2 className="font-display text-lg font-medium text-olive">
                Persiapan Sebelum Kunjungan
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/85">
                {service.preparations.map((prep) => (
                  <li key={prep} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-ochre"
                      aria-hidden="true"
                    />
                    <span>{prep}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar Ringkasan Layanan & Reservasi */}
          <aside className="lg:col-span-4">
            <div className="bg-olive p-8 text-white">
              <h2 className="font-display text-sm font-medium tracking-[0.12em] text-white uppercase">
                RINGKASAN LAYANAN
              </h2>
              <dl className="mt-5 space-y-4 border-t border-white/25 pt-5 text-sm">
                <div>
                  <dt className="text-xs text-olive-tint uppercase">
                    Estimasi Durasi
                  </dt>
                  <dd className="mt-1 font-medium text-white">
                    {service.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-olive-tint uppercase">
                    Cakupan Kepesertaan
                  </dt>
                  <dd className="mt-1 font-medium text-white">
                    {service.coverage}
                  </dd>
                </div>
              </dl>

              <Link
                href={`/reservasi?poli=${service.slug}&jenis=${
                  service.bpjsEligible ? "bpjs" : "umum"
                }`}
                className="mt-8 block w-full bg-white py-3.5 text-center text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive-tint"
              >
                Buat Janji Layanan Ini
              </Link>
            </div>

            {relatedDoctors.length > 0 && (
              <div className="mt-6 border border-olive/20 bg-canvas p-7">
                <h2 className="font-display text-xs font-semibold tracking-[0.12em] text-olive uppercase">
                  DOKTER TERKAIT
                </h2>
                <ul className="mt-4 divide-y divide-olive/10">
                  {relatedDoctors.map((doc) => (
                    <li key={doc.id} className="py-3">
                      <p className="font-display text-sm font-medium text-ink">
                        {doc.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ink/75">{doc.role}</p>
                      <Link
                        href={`/reservasi?poli=${service.slug}&dokter=${doc.id}`}
                        className="mt-2 inline-block text-xs font-semibold text-olive underline"
                      >
                        Pilih dokter ini
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
