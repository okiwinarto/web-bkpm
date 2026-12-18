import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinic";

export function SiteFooter() {
  const waClean = CLINIC_INFO.whatsappNumber.replace(/[^0-9]/g, "");
  const waDirect = `https://wa.me/${waClean}?text=${encodeURIComponent(
    "Halo Klinik Utama BKPM, saya ingin bertanya mengenai layanan dan jadwal dokter.",
  )}`;

  return (
    <footer className="border-t border-olive/15 bg-canvas text-ink">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-6 py-8 text-xs tracking-wide text-sage md:flex-row md:items-center md:px-10">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-display font-medium text-olive">
            © 2026 KLINIK UTAMA BKPM
          </span>
          <Link
            href="/privasi"
            className="text-ink/80 transition-colors hover:text-olive hover:underline"
          >
            KEBIJAKAN PRIVASI
          </Link>
          <Link
            href="/syarat-ketentuan"
            className="text-ink/80 transition-colors hover:text-olive hover:underline"
          >
            SYARAT & KETENTUAN
          </Link>
        </div>

        <div className="text-ink/75">
          {CLINIC_INFO.brandSubtitle} ·{" "}
          <span className="font-medium text-olive">bkpm.my.id</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={waDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-olive transition-colors hover:text-ink hover:underline"
          >
            WHATSAPP
          </a>
          <a
            href={`mailto:${CLINIC_INFO.email}`}
            className="font-medium text-olive transition-colors hover:text-ink hover:underline"
          >
            EMAIL
          </a>
          <Link
            href="/reservasi"
            className="font-medium text-olive transition-colors hover:text-ink hover:underline"
          >
            RESERVASI
          </Link>
        </div>
      </div>
    </footer>
  );
}
