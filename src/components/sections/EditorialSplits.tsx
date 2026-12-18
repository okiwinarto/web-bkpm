import Image from "next/image";
import {
  BreathBotanicalIcon,
  StethoscopeLineIcon,
} from "@/components/icons/EditorialLineArt";
import { Reveal } from "@/components/ui/Reveal";
import {
  CONVICTION_PILLARS,
  PATIENT_FOCUS_COLUMNS,
  VISION_MISSION,
} from "@/data/clinic";

export function EditorialSplits() {
  return (
    <div className="bg-canvas">
      {/* Split 1: Keyakinan Klinis (Foto Kiri · Pilar 01-03 Kanan) */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
          <Reveal className="md:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-warm">
              <Image
                src="/images/split-facade.jpg"
                alt="Fasad paviliun Klinik Utama BKPM berbingkai pepohonan zaitun"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-7 md:pl-4">
            <h2 className="font-display text-2xl leading-[1.35] font-normal text-olive sm:text-3xl md:text-[2.125rem]">
              Kami bertumpu pada keyakinan klinis bahwa:
            </h2>

            <ol className="mt-10 divide-y divide-olive/15 border-t border-olive/15">
              {CONVICTION_PILLARS.map((pillar) => (
                <li
                  key={pillar.index}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-display text-sm font-normal text-olive-muted/80 sm:col-span-2">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-medium text-olive">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.7] text-ink/85">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Split 2: Fokus Pasien (Teks Kiri · Foto Kanan) */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
          <Reveal className="order-2 md:order-1 md:col-span-6">
            <h2 className="font-display text-2xl leading-[1.35] font-normal text-olive sm:text-3xl md:text-[2.125rem]">
              Bukan sekadar ruang periksa, melainkan tempat napas kembali tenang
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-olive/15 pt-8 sm:grid-cols-2">
              {PATIENT_FOCUS_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="font-display text-sm font-medium tracking-[0.06em] text-olive uppercase">
                    {col.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink/85">
                    {col.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 md:order-2 md:col-span-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-warm">
              <Image
                src="/images/split-consultation.jpg"
                alt="Ruang konsultasi dokter spesialis paru yang tenang dan bercahaya alami"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Split 3: Visi (Foto Kiri · Visi + Line-Art Botani Kanan) */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
          <Reveal className="md:col-span-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-warm">
              <Image
                src="/images/split-vision.jpg"
                alt="Taman kaca botani dengan pepohonan zaitun dan eukaliptus di dalam klinik"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-6 md:pl-6">
            <h2 className="font-display text-3xl font-normal text-olive md:text-[2.25rem]">
              Visi
            </h2>
            <p className="mt-6 max-w-[54ch] text-base leading-[1.8] text-ink/90 md:text-[17px]">
              {VISION_MISSION.vision}
            </p>
            <div className="mt-10 flex justify-end">
              <BreathBotanicalIcon className="h-24 w-24" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Split 4: Misi (Misi + Line-Art Stetoskop Kiri · Foto Instrumen Kanan) */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
          <Reveal className="order-2 md:order-1 md:col-span-6 md:pr-6">
            <h2 className="font-display text-3xl font-normal text-olive md:text-[2.25rem]">
              Misi
            </h2>
            <div className="mt-6 space-y-5">
              {VISION_MISSION.missionParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-[56ch] text-base leading-[1.8] text-ink/90"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-10">
              <StethoscopeLineIcon className="h-16 w-16" />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 md:order-2 md:col-span-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-warm">
              <Image
                src="/images/split-mission.jpg"
                alt="Instrumen stetoskop baja tahan karat dan perangkat inhalasi presisi"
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
