export type PricingPlan = {
  name: string;
  category: string;
  price: string;
  desc: string;
  features: string[];
  time: string;
  isPopular: boolean;
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Essential",
    category: "Website",
    price: "Rp 1.750.000",
    desc: "Cocok untuk UMKM & Campaign Marketing",
    features: ["1-2 Halaman (Single Page)", "Responsive Design (Mobile & Desktop)", "Modern UI Design", "Contact Form", "Basic On-Page SEO", "Social Media Integration", "WhatsApp Integration", "Domain + Hosting 1 Tahun", "Email Bisnis 1 Tahun", "Gratis Revisi Minor", "Gratis 1x Revisi Mayor", "Gratis Maintenance 7 Hari"],
    time: "3-5 Hari",
    isPopular: false,
  },
  {
    name: "Business",
    category: "Website",
    price: "Rp 2.800.000",
    desc: "Representasi perusahaan profesional",
    features: ["4-6 Halaman (Multi Page)", "Responsive Design (Mobile & Desktop)", "Premium UI Design", "Contact Form", "Gallery", "Basic SEO", "Google Maps Integration", "Social Media Integration", "WhatsApp Integration", "Domain + Hosting 1 Tahun", "Email Bisnis 1 Tahun", "Gratis Revisi Minor", "Gratis 2x Revisi Mayor", "Gratis Maintenance 14 Hari"],
    time: "7-14 Hari",
    isPopular: true,
  },
  {
    name: "Custom",
    category: "Website",
    price: "By Quotation",
    desc: "Dashboard Custom",
    features: ["Jumlah Halaman Fleksibel", "Responsive Design (Mobile & Desktop)", "Custom UI Design", "Dashboard Admin", "Multi Role User (Optional)", "CMS (Optional)", "Optimisasi SEO", "Payment Gateway (Optional)", "Third Party Api (Optional)", "Domain + Hosting 1 Tahun", "Email Bisnis 1 Tahun", "Gratis Revisi Minor", "Gratis 3x Revisi Mayor", "Dokumentasi System", "Training Admin", "Gratis Maintenance 1 Bulan"],
    time: "Custom (TBD)",
    isPopular: false,
  },
  {
    name: "Essential",
    category: "Mobile",
    price: "Rp 4.800.000",
    desc: "Cocok untuk MVP & aplikasi sederhana",
    features: [
      "2-4 Halaman (Screen)",
      "Android APK",
      "Responsive Mobile UI",
      "Modern UI Design",
      "Navigation & Authentication",
      "Firebase Integration",
      "Basic API Integration",
      "Gratis Revisi Minor",
      "Gratis 1x Revisi Mayor",
      "Gratis Maintenance 7 Hari"
    ],
    time: "7-14 Hari",
    isPopular: false,
  },
  {
    name: "Business",
    category: "Mobile",
    price: "Rp 13.000.000",
    desc: "Aplikasi bisnis dengan fitur lebih lengkap",
    features: [
      "5-10 Halaman (Screen)",
      "Android APK",
      "Premium UI Design",
      "Authentication",
      "REST API Integration",
      "Push Notification",
      "Dashboard Admin",
      "Google Maps Integration",
      "Firebase Integration",
      "Gratis Revisi Minor",
      "Gratis 2x Revisi Mayor",
      "Gratis Maintenance 14 Hari"
    ],
    time: "2-4 Minggu",
    isPopular: true,
  },
  {
    name: "Custom",
    category: "Mobile",
    price: "By Quotation",
    desc: "Aplikasi custom sesuai kebutuhan bisnis",
    features: [
      "Jumlah Screen Fleksibel",
      "Android & iOS (Opsional)",
      "Custom UI/UX Design",
      "Dashboard Admin",
      "Multi Role User",
      "CMS (Opsional)",
      "Payment Gateway (Opsional)",
      "Third Party API (Opsional)",
      "Firebase Integration",
      "Push Notification",
      "Dokumentasi Sistem",
      "Training Admin",
      "Gratis Revisi Minor",
      "Gratis 3x Revisi Mayor",
      "Gratis Maintenance 1 Bulan"
    ],
    time: "Custom (TBD)",
    isPopular: false,
  },
  {
    name: "Essential",
    category: "UI/UX",
    price: "Rp 500.000",
    desc: "Cocok untuk landing page & MVP",
    features: [
      "2-4 Screen Design",
      "Modern UI Design",
      "Mobile / Desktop Design",
      "Interactive Prototype",
      "Design System Basic",
      "Asset Export",
      "Gratis Revisi Minor",
      "Gratis 1x Revisi Mayor"
    ],
    time: "2-5 Hari",
    isPopular: false,
  },
  {
    name: "Business",
    category: "UI/UX",
    price: "Rp 2.350.000",
    desc: "Desain profesional untuk website & aplikasi",
    features: [
      "5-15 Screen Design",
      "Premium UI Design",
      "UX Research Basic",
      "Wireframe",
      "Interactive Prototype",
      "Design System",
      "Developer Handoff",
      "Asset Export",
      "Gratis Revisi Minor",
      "Gratis 2x Revisi Mayor"
    ],
    time: "5-10 Hari",
    isPopular: true,
  },
  {
    name: "Custom",
    category: "UI/UX",
    price: "By Quotation",
    desc: "UI/UX sesuai kebutuhan bisnis",
    features: [
      "Jumlah Screen Fleksibel",
      "UI/UX Research",
      "User Flow",
      "Information Architecture",
      "Wireframe",
      "Custom UI Design",
      "Interactive Prototype",
      "Design System Lengkap",
      "Developer Handoff",
      "Gratis Revisi Minor",
      "Gratis 3x Revisi Mayor"
    ],
    time: "Custom (TBD)",
    isPopular: false,
  },
];

export const CATEGORIES = ["Website", "Mobile", "UI/UX"];
