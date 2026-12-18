import Link from "next/link";
import { BkpmEmblem } from "@/components/icons/EditorialLineArt";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-canvas px-6 pt-28 pb-20">
      <div className="max-w-lg text-center">
        <div className="flex justify-center">
          <BkpmEmblem tone="olive" className="h-16 w-16" />
        </div>
        <p className="font-display mt-8 text-sm tracking-[0.16em] text-olive-muted uppercase">
          404 · HALAMAN TIDAK DITEMUKAN
        </p>
        <h1 className="mt-3 font-display text-3xl font-normal text-olive sm:text-4xl">
          Halaman yang Anda cari belum tersedia
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink/80">
          Alamat mungkin telah dipindahkan atau tautan tidak lengkap. Anda dapat kembali ke beranda atau langsung memeriksa jadwal praktik dokter kami.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="bg-olive px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/jadwal-dokter"
            className="border border-olive px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive hover:text-white"
          >
            Jadwal Dokter
          </Link>
        </div>
      </div>
    </div>
  );
}
