import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Montserrat } from "next/font/google";
import { BookingProvider } from "@/components/booking/booking-context";
import { empresa } from "@/content/site";
import { openingHoursSpecification } from "@/lib/horarios";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Defina NEXT_PUBLIC_SITE_URL com o domínio final (ex.: https://alinebronze.com.br).
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const titulo = "Aline Bronze | Bronzeamento e Spa Corporal em Porto Velho – RO";
const descricao =
  "Bronzeamento natural, esfumado, banho de lua, decapagem e spa corporal em Porto Velho. Referência em bronzeamento. Agende pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: titulo,
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Aline Bronze · Banhos & Spa Corporais",
    title: titulo,
    description: descricao,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: titulo, description: descricao },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F9E9DD",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: `${empresa.nome} · ${empresa.assinatura}`,
  description: descricao,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.jpg`,
  logo: `${siteUrl}/imagens/logo-aline-bronze.png`,
  telephone: "+55 69 99290-7169",
  priceRange: "Consulte valores",
  sameAs: [empresa.instagram],
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Joaquim Nabuco, 1919",
    addressLocality: "Porto Velho",
    addressRegion: "RO",
    postalCode: empresa.cep,
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: empresa.lat, longitude: empresa.lng },
  openingHoursSpecification: openingHoursSpecification(),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${greatVibes.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca que o JS está ativo: só então as entradas animadas começam escondidas. */}
        {/* Trava de segurança: se o JS não hidratar em 3s (navegador antigo, rede ruim), mostra tudo sem animação. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;if('IntersectionObserver'in window){d.classList.add('js');setTimeout(function(){if(!window.__hidratou)d.classList.remove('js')},3000)}",
          }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-chocolate focus:px-5 focus:py-3 focus:text-creme"
        >
          Pular para o conteúdo
        </a>
        <BookingProvider>{children}</BookingProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
