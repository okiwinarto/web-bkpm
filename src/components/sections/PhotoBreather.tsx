import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

interface PhotoBreatherProps {
  src: string;
  alt: string;
  caption?: string;
}

export function PhotoBreather({ src, alt, caption }: PhotoBreatherProps) {
  return (
    <section className="bg-canvas py-10 md:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 md:px-10">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-warm">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover"
            />
          </div>
          {caption && (
            <p className="mt-3 text-xs tracking-wide text-sage uppercase">
              {caption}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
