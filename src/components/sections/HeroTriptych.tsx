"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CLINIC_INFO } from "@/data/clinic";

const HERO_FRAMES = [
  {
    src: "/images/hero-atrium.jpg",
    alt: "Atrium Klinik Utama BKPM bernuansa batu alam dan cahaya alami",
  },
  {
    src: "/images/hero-diagnostics.jpg",
    alt: "Peralatan diagnostik spirometri dan instrumen respirasi Klinik BKPM",
  },
  {
    src: "/images/hero-sanctuary.jpg",
    alt: "Ruang konsultasi paru yang tenang dengan pencahayaan pagi alami",
  },
] as const;

export function HeroTriptych() {
  const words = CLINIC_INFO.heroRotatingWords;
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <section
      aria-label="Beranda Klinik Utama BKPM"
      className="bg-canvas pt-28 pb-14 md:pt-36 md:pb-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Lockup Judul Terpusat — Menggantikan pola BWB dengan rotasi kata yang stabil & tidak pernah kosong */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-[2.25rem] leading-[1.15] font-normal tracking-[0.04em] text-olive sm:text-5xl md:text-[3.35rem]">
            {CLINIC_INFO.brandShort}
          </h1>

          <div
            className="mt-2 flex h-11 items-center justify-center overflow-hidden sm:h-12"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={words[wordIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-xl font-normal tracking-wide text-olive-muted sm:text-2xl md:text-[1.75rem]"
              >
                {words[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mx-auto mt-5 max-w-[56ch] text-[15px] leading-[1.7] text-ink/85 md:text-base">
            {CLINIC_INFO.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/reservasi"
              className="bg-olive px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
            >
              Buat Janji Temu
            </Link>
            <Link
              href="/jadwal-dokter"
              className="border border-olive px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-olive uppercase transition-colors hover:bg-olive hover:text-white"
            >
              Lihat Jadwal Dokter
            </Link>
          </div>
        </div>

        {/* Triptych Fotografi Vertikal 3 Panel (Sudut Tajam 0px ala BWB) */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 md:mt-16">
          {HERO_FRAMES.map((frame, index) => (
            <motion.div
              key={frame.src}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.08 * index,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative aspect-[3/4] w-full overflow-hidden bg-surface-warm"
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                priority={index < 2}
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
