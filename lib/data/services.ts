export type Mockup = "browser" | "phone" | "artboard" | "diagram";

export type Service = {
  title: string;
  desc: string;
  /** Deliverable utama — diambil dari paket di section Harga */
  features: string[];
  price: string;
  time: string;
  cta: { label: string; href: string };
  mockup: Mockup;
  from: string;
  to: string;
};

export const SERVICES: Service[] = [
  {
    title: "Website Development",
    desc: "Landing Page, Company Profile, Corporate Website, Dashboard, ERP, dan CRM.",
    features: [
      "Responsive mobile & desktop",
      "Basic On-Page SEO",
      "Domain + hosting 1 tahun",
    ],
    price: "Mulai Rp 1.750.000",
    time: "3-5 hari",
    cta: { label: "Lihat paket", href: "/#pricing" },
    mockup: "browser",
    from: "#0373FF",
    to: "#5B9BFF",
  },
  {
    title: "Mobile App Development",
    desc: "Aplikasi Android & iOS native atau cross-platform menggunakan Flutter.",
    features: ["Android APK siap rilis", "Navigation & Authentication"],
    price: "Mulai Rp 4.800.000",
    time: "7-14 hari",
    cta: { label: "Lihat paket", href: "/#pricing" },
    mockup: "phone",
    from: "#4F6FF5",
    to: "#93A9FF",
  },
  {
    title: "UI/UX Design",
    desc: "User Research, Wireframing, High Fidelity Prototyping, dan Design System.",
    features: ["Interactive Prototype", "Design System Basic"],
    price: "Mulai Rp 500.000",
    time: "2-5 hari",
    cta: { label: "Lihat contoh", href: "/#portfolio" },
    mockup: "artboard",
    from: "#8B5CF6",
    to: "#C4B5FD",
  },
  {
    title: "Custom Software",
    desc: "SaaS, Sistem Otomatisasi, dan Integrasi API yang kompleks.",
    features: ["Dashboard Admin & multi role", "Dokumentasi sistem"],
    price: "By Quotation",
    time: "Custom",
    cta: { label: "Diskusikan kebutuhan", href: "/#contact" },
    mockup: "diagram",
    from: "#0373FF",
    to: "#A78BFA",
  },
];
