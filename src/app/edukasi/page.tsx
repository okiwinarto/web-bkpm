import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EDUCATION_ARTICLES } from "@/data/articles";
import { getDoctorById } from "@/data/doctors";

export const metadata: Metadata = {
  title: "Edukasi Kesehatan Paru",
  description:
    "Kumpulan artikel edukasi kesehatan paru dari dokter spesialis Klinik Utama BKPM mengenai tuberkulosis, asma, spirometri, dan program berhenti merokok.",
};

export default function EducationIndexPage() {
  return (
    <div className="bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="max-w-3xl border-b border-olive/15 pb-10">
          <h1 className="font-display text-3xl leading-[1.2] font-normal text-olive sm:text-4xl md:text-5xl">
            Edukasi & Literasi Kesehatan Paru
          </h1>
          <p className="mt-5 text-base leading-[1.75] text-ink/85 md:text-lg">
            Informasi berbasis praktik klinis untuk membantu pasien memahami gejala pernapasan, persiapan tes diagnostik, hingga langkah pencegahan di rumah.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
          {EDUCATION_ARTICLES.map((article) => {
            const author = getDoctorById(article.authorId);
            return (
              <article
                key={article.slug}
                className="group flex flex-col border-b border-olive/15 pb-10"
              >
                <Link
                  href={`/edukasi/${article.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-surface-warm"
                >
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="mt-6 flex items-center justify-between text-xs tracking-wide text-sage uppercase">
                  <span>{article.category}</span>
                  <span className="tabular-nums">
                    {article.publishedAt} · {article.readMinutes} Menit Baca
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl leading-[1.35] font-normal text-olive">
                  <Link
                    href={`/edukasi/${article.slug}`}
                    className="transition-colors hover:text-ink"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 max-w-[62ch] text-base leading-[1.75] text-ink/85">
                  {article.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  {author && (
                    <span className="text-xs text-ink/75">
                      Peninjau: <strong className="text-olive">{author.name}</strong>
                    </span>
                  )}
                  <Link
                    href={`/edukasi/${article.slug}`}
                    className="text-xs font-semibold tracking-[0.12em] text-olive uppercase underline hover:text-ink"
                  >
                    Baca Selengkapnya
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
