import type { Metadata } from "next";
import { PortfolioGallery } from "./PortfolioGallery";
import { PORTFOLIO_ITEMS } from "@/lib/data/portfolio";
import { SITE, absoluteUrl } from "@/lib/site";

/** Halaman ini sebelumnya "use client" sehingga tidak bisa mengekspor
 *  metadata sama sekali — judul dan deskripsinya ikut default root. */
export const metadata: Metadata = {
  title: "Portofolio Proyek",
  description:
    "Kumpulan proyek yang dikerjakan Celiium Studio: website company profile, dashboard sistem keuangan, dan landing page untuk berbagai industri.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: `Portofolio Proyek | ${SITE.name}`,
    description:
      "Kumpulan proyek yang dikerjakan Celiium Studio untuk berbagai industri.",
    url: absoluteUrl("/portfolio"),
    type: "website",
  },
};

export default function PortfolioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: SITE.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Portofolio",
            item: absoluteUrl("/portfolio"),
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Portofolio Celiium Studio",
        itemListElement: PORTFOLIO_ITEMS.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.title,
          url: item.link,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioGallery />
    </>
  );
}
