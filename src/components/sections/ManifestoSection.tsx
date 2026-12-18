import { BkpmEmblem } from "@/components/icons/EditorialLineArt";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC_INFO } from "@/data/clinic";

export function ManifestoSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="manifesto-heading"
      className="bg-canvas py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2
            id="manifesto-heading"
            className="font-display text-2xl leading-[1.45] font-normal text-olive sm:text-3xl md:text-[2.125rem]"
          >
            {CLINIC_INFO.manifesto}
          </h2>
          <div className="mt-14 flex justify-center">
            <BkpmEmblem
              tone="olive"
              className="animate-bkpm-spin h-20 w-20 md:h-24 md:w-24"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
