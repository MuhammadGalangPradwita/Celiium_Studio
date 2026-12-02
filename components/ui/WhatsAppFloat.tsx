import { SITE } from "@/lib/site";

const MESSAGE = "Halo Celiium Studio, saya ingin berkonsultasi mengenai proyek saya.";

/**
 * Tombol WhatsApp permanen di pojok kanan bawah.
 * Pola yang dipakai hampir semua situs jasa di Indonesia: kanal kontak
 * utama harus selalu terjangkau tanpa perlu menggulir ke form.
 */
export function WhatsAppFloat() {
  const href = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    MESSAGE
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi Celiium Studio lewat WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-0 overflow-hidden rounded-full bg-[#25D366] py-3.5 pl-3.5 pr-3.5 text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.65)] transition-[padding,box-shadow] duration-300 hover:pr-5 hover:shadow-[0_18px_40px_-10px_rgba(37,211,102,0.8)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      {/* Cincin denyut — berhenti saat kursor masuk dan saat pengguna
          meminta pengurangan animasi. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 group-hover:hidden motion-reduce:hidden"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="relative h-7 w-7 flex-none"
      >
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35.99 2.51c.12.17 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
      </svg>

      <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width,margin] duration-300 group-hover:ml-2.5 group-hover:max-w-[10rem]">
        Hubungi Kami
      </span>
    </a>
  );
}
