"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BkpmEmblem } from "@/components/icons/EditorialLineArt";

const NAV_ITEMS = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Layanan", href: "/layanan" },
  { label: "Jadwal Dokter", href: "/jadwal-dokter" },
  { label: "Edukasi", href: "/edukasi" },
  { label: "Kontak", href: "/#kontak" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? "border-b border-olive/15 bg-canvas/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 text-olive focus-visible:outline-ochre"
          aria-label="Klinik Utama BKPM Beranda"
        >
          <BkpmEmblem
            tone="olive"
            className="h-10 w-10 transition-transform duration-500 group-hover:rotate-45"
          />
          <span className="font-display text-sm font-medium tracking-[0.18em] text-olive uppercase">
            Klinik BKPM
          </span>
        </Link>

        {/* Navigasi Desktop */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href !== "/#tentang" &&
              item.href !== "/#kontak" &&
              pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors ${
                  isActive
                    ? "font-semibold text-ink underline decoration-olive decoration-2 underline-offset-8"
                    : "text-olive hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/reservasi"
            className="bg-olive px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
          >
            Buat Janji
          </Link>
        </nav>

        {/* Tombol Menu Mobile */}
        <div className="flex items-center gap-3 lg:hidden">
          <Link
            href="/reservasi"
            onClick={() => setMobileOpen(false)}
            className="bg-olive px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-olive-dark"
          >
            Buat Janji
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="flex h-10 w-10 items-center justify-center border border-olive/30 bg-canvas text-olive transition-colors hover:border-olive hover:bg-surface-warm"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Panel Menu Mobile */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="border-t border-olive/15 bg-canvas px-6 py-6 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-olive/10">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 font-display text-base font-normal tracking-wide text-olive transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-olive/15 pt-5">
            <Link
              href="/reservasi"
              onClick={() => setMobileOpen(false)}
              className="block w-full bg-olive py-3.5 text-center text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-olive-dark"
            >
              Buat Janji Pemeriksaan
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
