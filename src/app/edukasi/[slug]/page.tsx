import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EDUCATION_ARTICLES, getArticleBySlug } from "@/data/articles";
import { getDoctorById } from "@/data/doctors";

export function generateStaticParams() {
  return EDUCATION_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function EducationArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const author = getDoctorById(article.authorId);
  const otherArticles = EDUCATION_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2,
  );

  return (
    <div className="bg-canvas pt-32 pb-24">
      <article className="mx-auto max-w-[920px] px-6 md:px-10">
        <Link
          href="/edukasi"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-olive uppercase hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Semua Artikel Edukasi
        </Link>

        <header className="mt-8 border-b border-olive/15 pb-8">
          <div className="flex flex-wrap items-center gap-4 text-xs tracking-wide text-sage uppercase">
            <span>{article.category}</span>
            <span>·</span>
            <span className="tabular-nums">{article.publishedAt}</span>
            <span>·</span>
            <span className="tabular-nums">{article.readMinutes} Menit Baca</span>
          </div>

          <h1 className="mt-4 font-display text-3xl leading-[1.2] font-normal text-olive sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-5 max-w-[66ch] text-base leading-[1.8] text-ink/85 md:text-lg">
            {article.excerpt}
          </p>

          {author && (
            <div className="mt-6 flex items-center gap-4">
              <div className="relative h-12 w-12 overflow-hidden bg-surface-warm">
                <Image
                  src={author.image}
                  alt={author.name}
                  fill
                  sizes="48px"
                  className="object-cover grayscale"
                />
              </div>
              <div>
                <p className="font-display text-sm font-medium text-olive">
                  {author.name}
                </p>
                <p className="text-xs text-ink/75">{author.role}</p>
              </div>
            </div>
          )}
        </header>

        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden bg-surface-warm">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 920px) 100vw, 920px"
            className="object-cover"
          />
        </div>

        {/* Poin Kunci */}
        <div className="mt-10 bg-olive p-7 text-white sm:p-9">
          <h2 className="font-display text-xs font-medium tracking-[0.14em] text-olive-tint uppercase">
            POIN KUNCI PEMBACA
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-ochre"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Isi Artikel (Ukuran Baca Nyaman 66ch) */}
        <div className="mt-12 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-normal text-olive">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="max-w-[66ch] text-base leading-[1.85] text-ink/90"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Penafian Medis & CTA Reservasi */}
        <div className="mt-14 border border-olive/20 bg-surface-warm p-7 sm:p-9">
          <p className="text-sm leading-relaxed text-ink/80">
            <strong className="font-semibold text-olive">Catatan Medis:</strong>{" "}
            Artikel ini disusun untuk edukasi masyarakat dan tidak menggantikan pemeriksaan tatap muka bersama dokter spesialis paru. Bila Anda mengalami sesak berat mendadak atau batuk darah, segera kunjungi unit gawat darurat terdekat.
          </p>
          <div className="mt-6">
            <Link
              href="/reservasi"
              className="inline-block bg-olive px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
            >
              Konsultasi dengan Dokter BKPM
            </Link>
          </div>
        </div>

        {/* Artikel Terkait */}
        <aside className="mt-16 border-t border-olive/15 pt-10">
          <h2 className="font-display text-xl font-normal text-olive">
            Artikel Edukasi Lainnya
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                href={`/edukasi/${other.slug}`}
                className="group border border-olive/15 p-6 transition-colors hover:border-olive"
              >
                <span className="text-xs tracking-wide text-sage uppercase">
                  {other.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-medium text-olive group-hover:text-ink">
                  {other.title}
                </h3>
                <p className="mt-2 text-sm text-ink/75">{other.excerpt}</p>
              </Link>
            ))}
          </div>
        </aside>
      </article>
    </div>
  );
}
