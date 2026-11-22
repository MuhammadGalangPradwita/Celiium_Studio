"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  name: string;
  href: string;
  id: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { name: "Beranda", href: "/", id: "home" },
  { name: "Tentang", href: "/#about", id: "about" },
  { name: "Produk & Layanan", href: "/#services", id: "services" },
  { name: "Portofolio", href: "/#portfolio", id: "portfolio" },
  { name: "FAQ", href: "/#faq", id: "faq" },
  { name: "Kontak", href: "/#contact", id: "contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      if (window.scrollY < 150) {
        setActiveId("home");
        return;
      }

      // Urut sesuai posisinya di halaman. Section yang tidak punya tautan nav
      // (pricing, testimonials) sengaja tidak didaftar: saat berada di sana,
      // tautan terdekat di atasnya yang tetap aktif.
      const sectionIds = ["about", "services", "portfolio", "faq", "contact"];

      // Garis acuan tepat di bawah navbar yang melayang.
      const line = window.scrollY + 260;

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = id;
      }

      // Di dasar halaman, section terakhir sering terlalu pendek untuk
      // melewati garis acuan, jadi tandai langsung sebagai aktif.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = sectionIds[sectionIds.length - 1];

      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      {/* Floating Capsule / Island Navbar */}
      <div
        className={cn(
          "pointer-events-auto w-full max-w-md sm:max-w-lg lg:w-fit lg:max-w-none rounded-full py-2.5 sm:py-3 pl-5 sm:pl-6 pr-2.5 sm:pr-3 flex items-center justify-between lg:justify-start gap-4 lg:gap-9 xl:gap-10",
          "bg-white/75 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/70",
          "transition-[box-shadow,background-color,border-color] duration-300",
          scrolled
            ? "border border-gray-200/80 shadow-[0_12px_40px_-12px_rgba(16,24,60,0.28)]"
            : "border border-gray-100/90 shadow-[0_4px_25px_rgba(0,0,0,0.08)]"
        )}
      >
        
        {/* Left: Swirl Logo */}
        <Link
          href="/"
          onClick={() => {
            setActiveId("home");
            setIsOpen(false);
          }}
          className="flex items-center shrink-0 focus:outline-none"
        >
          <img
            src="/images/Logo Celiium Studio No BG.png"
            alt="Celiium Studio"
            className="h-10 w-10 sm:h-11 sm:w-11 object-contain hover:scale-105 transition-transform duration-200"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-9">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={cn(
                  "text-base transition-colors duration-200 whitespace-nowrap",
                  isActive
                    ? "text-[#0070F3] font-semibold"
                    : "text-gray-500 hover:text-[#0070F3] font-medium"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block shrink-0">
          <Link
            href="/#contact"
            onClick={() => setActiveId("contact")}
            className="inline-flex items-center justify-center bg-[#0070F3] hover:bg-[#005cd6] text-white text-base font-medium px-7 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98] whitespace-nowrap"
          >
            Free Consultant
          </Link>
        </div>

        {/* Mobile Actions: Mini CTA + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#contact"
            onClick={() => {
              setActiveId("contact");
              setIsOpen(false);
            }}
            className="inline-flex items-center justify-center bg-[#0070F3] hover:bg-[#005cd6] text-white text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2 rounded-full transition-colors whitespace-nowrap"
          >
            Free Consultant
          </Link>
          <button
            type="button"
            className="p-2 rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={cn(
          "pointer-events-auto w-full max-w-sm mt-2 overflow-hidden transition-all duration-300 ease-in-out lg:hidden",
          isOpen
            ? "max-h-96 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/90 p-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveId(link.id);
                  setIsOpen(false);
                }}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-sm transition-colors",
                  isActive
                    ? "bg-blue-50 text-[#0070F3] font-semibold"
                    : "text-gray-600 hover:text-[#0070F3] hover:bg-gray-50 font-medium"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}

