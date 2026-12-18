import Image from "next/image";
import Link from "next/link";
import { LeafQuillIcon } from "@/components/icons/EditorialLineArt";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC_VALUES } from "@/data/clinic";

export function ValuesBlock() {
  return (
    <div className="bg-canvas">
      {/* Blok Nilai Inti (#485542 dengan ikon daun-pena di kanan atas ala BWB rec381588886) */}
      <section className="py-10 md:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 md:px-10">
          <Reveal className="bg-olive px-6 py-14 text-white sm:px-12 md:px-16 md:py-20">
            <div className="flex items-start justify-between gap-6">
              <h2 className="max-w-2xl font-display text-2xl leading-[1.35] font-normal text-white sm:text-3xl md:text-[2.125rem]">
                Berpegang teguh pada nilai pelayanan kami:
              </h2>
              <LeafQuillIcon className="hidden h-16 w-16 shrink-0 sm:block" />
            </div>

            <hr className="my-10 border-white/35 md:my-12" />

            <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {CLINIC_VALUES.map((val) => (
                <div key={val.index} className="border-b border-white/20 pb-6">
                  <span className="font-display text-sm font-normal text-olive-tint">
                    {val.index}
                  </span>
                  <h3 className="mt-2 font-display text-base font-medium tracking-[0.06em] text-white uppercase">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-olive-tint">
                    {val.description}
                  </p>
                </div>
              ))}
              <div className="flex flex-col justify-between border-b border-white/20 pb-6">
                <p className="text-sm leading-[1.75] text-white">
                  Setiap kunjungan di Klinik Utama BKPM berhak memperoleh kepastian diagnosis, udara ruangan yang higienis, serta sikap pendampingan yang bermartabat.
                </p>
                <Link
                  href="/layanan"
                  className="mt-5 inline-block self-start border border-white/70 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-white hover:text-olive"
                >
                  Jelajahi Semua Layanan
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Split Pendukung: Budaya Pendampingan & Program Pemulihan */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
          <Reveal className="md:col-span-6">
            <h2 className="font-display text-2xl leading-[1.35] font-normal text-olive sm:text-3xl md:text-[2.125rem]">
              Kesehatan paru masyarakat dimulai dari satu langkah deteksi dini
            </h2>
            <p className="mt-6 max-w-[54ch] text-base leading-[1.8] text-ink/85">
              Kami membuka ruang kemitraan skrining kesehatan kerja bagi perusahaan, institusi pendidikan, serta kegiatan skrining kontak serumah untuk mempercepat eliminasi tuberkulosis dan penyakit saluran napas kronis.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/reservasi"
                className="bg-olive px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
              >
                Jadwalkan Kunjungan
              </Link>
              <Link
                href="/layanan/medical-check-up-respirasi"
                className="border border-olive px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive hover:text-white"
              >
                MCU Korporasi
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-warm">
              <Image
                src="/images/split-values.jpg"
                alt="Daun eukaliptus segar dan botol kaca jernih di meja kayu ruang pemulihan"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
