import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { EDUCATION_ARTICLES } from "@/data/articles";
import { getDoctorById } from "@/data/doctors";

export function EducationPreviewSection() {
  const featuredArticles = EDUCATION_ARTICLES.slice(0, 3);

  return (
    <section
      id="edukasi"
      aria-labelledby="education-heading"
      className="bg-canvas py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-olive/15 pb-8 md:flex-row md:items-end">
            <div>
              <h2
                id="education-heading"
                className="font-display text-2xl font-normal text-olive sm:text-3xl md:text-[2.125rem]"
              >
                Edukasi Kesehatan Paru
              </h2>
              <p className="mt-3 max-w-[58ch] text-base leading-[1.7] text-ink/85">
                Panduan klinis ringkas yang disusun oleh tim dokter Klinik Utama BKPM untuk membantu pasien dan keluarga mengambil keputusan kesehatan dengan tenang.
              </p>
            </div>
            <Link
              href="/edukasi"
              className="inline-flex shrink-0 items-center gap-2 border border-olive px-5 py-3 text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive hover:text-white"
            >
              Semua Artikel Edukasi
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {featuredArticles.map((article) => {
              const author = getDoctorById(article.authorId);
              return (
                <article key={article.slug} className="group flex flex-col">
                  <Link
                    href={`/edukasi/${article.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-surface-warm"
                  >
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="mt-5 flex items-center justify-between text-xs tracking-wide text-sage uppercase">
                    <span>{article.category}</span>
                    <span className="tabular-nums">{article.readMinutes} Menit Baca</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg leading-[1.4] font-medium text-olive">
                    <Link
                      href={`/edukasi/${article.slug}`}
                      className="transition-colors hover:text-ink"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-ink/80">
                    {article.excerpt}
                  </p>

                  {author && (
                    <p className="mt-4 border-t border-olive/15 pt-3 text-xs text-ink/75">
                      Ditinjau oleh <span className="font-medium text-olive">{author.name}</span>
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
