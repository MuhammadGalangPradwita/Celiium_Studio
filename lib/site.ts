/**
 * Satu sumber data untuk identitas situs.
 * Semua metadata, sitemap, robots, dan structured data membaca dari sini —
 * jadi saat domain atau kontak berubah, cukup diubah di file ini saja.
 */
export const SITE = {
  url: "https://celiiumstudio.com",
  name: "Celiium Studio",
  title: "Celiium Studio | Modern Software House & Digital Solutions",
  description:
    "Celiium Studio membantu bisnis membangun solusi digital modern melalui layanan pengembangan software end-to-end dengan proses transparan dan teknologi terkini.",
  locale: "id_ID",
  language: "id-ID",

  contact: {
    phone: "+6285647384396",
    phoneDisplay: "0856 4738 4396",
    email: "hello@celiiumstudio.com",
    whatsapp: "6285647384396",
  },

  address: {
    street: "Perumahan Cherryfield Cluster Cistena No.A2, Bojongsoang",
    locality: "Kabupaten Bandung",
    region: "Jawa Barat",
    postalCode: "40288",
    country: "ID",
  },

  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },

  social: {
    instagram: "https://instagram.com/celiiumstudio",
    linkedin: "https://linkedin.com/company/celiiumstudio",
  },

  services: [
    "Website Development",
    "Mobile App Development",
    "UI/UX Design",
    "Custom Software",
  ],

  priceRange: "Rp 500.000 - Rp 13.000.000",
} as const;

/** Bantu menyusun URL absolut dari path relatif. */
export const absoluteUrl = (path = "") =>
  `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
