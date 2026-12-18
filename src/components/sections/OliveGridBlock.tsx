import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { ClinicService } from "@/data/services";

interface OliveGridBlockProps {
  id?: string;
  heading: string;
  leadStatement: string;
  services: ClinicService[];
  footerLinkHref?: string;
  footerLinkLabel?: string;
}

export function OliveGridBlock({
  id,
  heading,
  leadStatement,
  services,
  footerLinkHref,
  footerLinkLabel,
}: OliveGridBlockProps) {
  return (
    <section id={id} className="bg-canvas py-10 md:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 md:px-10">
        <Reveal className="bg-olive px-6 py-14 text-white sm:px-12 md:px-16 md:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-2xl font-normal text-white sm:text-3xl md:text-[2.125rem]">
                {heading}
              </h2>
              <p className="mt-4 max-w-[66ch] text-base leading-[1.75] text-olive-tint md:text-[17px]">
                {leadStatement}
              </p>
            </div>
            {footerLinkHref && footerLinkLabel && (
              <Link
                href={footerLinkHref}
                className="inline-flex shrink-0 items-center gap-2 border border-white/65 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-white hover:text-olive"
              >
                {footerLinkLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          <hr className="my-10 border-white/35 md:my-12" />

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/layanan/${service.slug}`}
                className="group block border-b border-white/20 pb-7 transition-colors hover:border-white"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-normal text-olive-tint">
                    {service.index}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-olive-tint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-base font-medium tracking-[0.06em] text-white uppercase">
                  {service.shortTitle}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-olive-tint">
                  {service.summary}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
