import Link from "next/link";
import { Container } from "@/components/ui/Container";

const COLUMNS = [
  {
    title: "Perusahaan",
    links: [
      { label: "Tentang", href: "/#about" },
      { label: "Portofolio", href: "/#portfolio" },
      { label: "Harga", href: "/#pricing" },
      { label: "Kontak", href: "/#contact" },
    ],
  },
  {
    title: "Layanan",
    links: [
      { label: "Website Development", href: "/#services" },
      { label: "Mobile App Development", href: "/#services" },
      { label: "UI/UX Design", href: "/#services" },
      { label: "Custom Software", href: "/#services" },
    ],
  },
  {
    title: "Sumber Daya",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Semua Proyek", href: "/portfolio" },
      { label: "Konsultasi Gratis", href: "/#contact" },
    ],
  },
  {
    title: "Kontak",
    links: [
      { label: "+62 856 4738 4396", href: "tel:+6285647384396" },
      { label: "Bandung, Indonesia", href: "/#contact" },
    ],
  },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/celiiumstudio" },
  { label: "LinkedIn", href: "https://linkedin.com/company/celiiumstudio" },
  { label: "WhatsApp", href: "https://wa.me/6285647384396" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate mt-12 overflow-hidden text-white lg:mt-16">
      {/* Gradasi mengikuti warna brand: biru primary -> ungu */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(115deg,#0373FF_0%,#4F6FF5_45%,#A78BFA_100%)]" />

      <Container className="relative pt-14 pb-10 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none mt-10 select-none text-center lg:mt-6"
        >
          <span className="font-heading block whitespace-nowrap bg-gradient-to-b from-white/25 to-white/[0.05] bg-clip-text py-[0.06em] text-[18vw] font-extrabold leading-[0.78] tracking-[-0.04em] text-transparent">
            CELIIUM
          </span>
        </div>

        {/* Kolom link */}
        <div className="mt-12 grid grid-cols-2 gap-10 lg:mt-14 lg:grid-cols-4 lg:gap-12">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/85 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Baris bawah */}
        <div className="mt-14 flex flex-col flex-wrap gap-6 border-t border-white/20 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 transition-colors hover:bg-white/20 hover:text-white"
              >
                {s.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/70 md:justify-end md:pr-14">
            <p>© {currentYear} Celiium Studio. All rights reserved.</p>
            <Link href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
