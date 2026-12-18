import { Reveal } from "@/components/ui/Reveal";
import { ACCREDITATIONS_PARTNERS, COMMITMENT_METRICS } from "@/data/clinic";

export function PartnersMetricsSection() {
  return (
    <div className="bg-canvas">
      {/* Pita Akreditasi & Jejaring Kesehatan (#485542 penuh ala BWB Brand Marquee) */}
      <section
        aria-label="Akreditasi dan Jejaring Kesehatan"
        className="bg-olive py-14 text-white md:py-16"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {ACCREDITATIONS_PARTNERS.map((partner) => (
              <div
                key={partner.code}
                className="flex flex-col justify-between border-l border-white/25 pl-4"
              >
                <span className="font-display text-sm font-medium tracking-[0.14em] text-white uppercase">
                  {partner.code}
                </span>
                <span className="mt-2 text-xs leading-relaxed text-olive-tint">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strip Komitmen & Metrik (1px rule di atas 3 kolom ala BWB rec381577049) */}
      <section className="bg-canvas py-20 md:py-24">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <Reveal>
            <h2 className="font-display text-2xl font-normal text-olive sm:text-3xl md:text-[2.125rem]">
              Komitmen Kami
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-10 border-t border-olive/35 pt-10 md:grid-cols-3 md:gap-12">
              {COMMITMENT_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-xs font-medium tracking-[0.14em] text-olive uppercase">
                    {metric.label}
                  </p>
                  <p className="tabular-nums mt-3 font-display text-3xl font-normal text-ink md:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm text-ink/75">{metric.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
