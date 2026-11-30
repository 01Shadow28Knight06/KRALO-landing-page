import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// 1. Fuentes Oficiales Suizas de Docker Rebrand (Grilli Type)
const gtPlanar = localFont({
  src: [
    {
      path: "../public/fonts/GT-Planar-Regular.3fe4c04e.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GT-Planar-Medium.b7a60ac9.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/GT-Planar-Black.aa2d6ded.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const gtStandard = localFont({
  src: [
    {
      path: "../public/fonts/GT-Standard-L-Standard-Regular.0360d45b.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GT-Standard-L-Standard-Medium.1b89603e.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/GT-Standard-L-Standard-Bold.2e05ffaf.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
});

const gtMono = localFont({
  src: [
    {
      path: "../public/fonts/GT-Standard-Mono-Regular.7f7cf40f.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GT-Standard-Mono-Medium.a579066f.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kralo.tech"),
  title: {
    default: "KRALO | Ingeniería de Software, Nube & MLOps para PYMEs",
    template: "%s | KRALO Tech Studio",
  },
  description:
    "Construimos la infraestructura tecnológica para empresas y PYMEs que no pueden permitirse fallar. Cloud DevOps, contenedores herméticos, inferencia privada y reducción de costos.",
  keywords: [
    "KRALO",
    "cloud microservicios pymes",
    "MLOps mexico latam",
    "inteligencia artificial empresas",
    "optimizacion costos AWS GCP",
    "modernizacion software legacy",
    "growth automation crm",
    "arquitectura serverless",
  ],
  authors: [{ name: "KRALO Tech Studio", url: "https://kralo.tech" }],
  creator: "KRALO Tech Studio",
  publisher: "KRALO",
  alternates: {
    canonical: "https://kralo.tech",
  },
  openGraph: {
    title: "KRALO | Tecnología de Vanguardia para PYMEs",
    description:
      "Arquitecturas de Nube, Microservicios e Inteligencia Artificial en producción para negocios reales. Reducción de 30-50% en facturación cloud.",
    url: "https://kralo.tech",
    siteName: "KRALO Tech Studio",
    images: [
      {
        url: "/assets/kralo-logo-symbol.svg",
        width: 800,
        height: 800,
        alt: "KRALO Tech Monogram",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KRALO | Implementación Tecnológica & Cloud para PYMEs",
    description:
      "Ingeniería de software robusta: microservicios, MLOps, IA generativa privada y reducción de costos de nube.",
    images: ["/assets/kralo-logo-symbol.svg"],
    creator: "@kralotech",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/assets/kralo-logo-symbol.svg",
    apple: "/assets/kralo-logo-symbol.svg",
  },
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KRALO Tech Studio",
  url: "https://kralo.tech",
  logo: "https://kralo.tech/assets/kralo-logo-symbol.svg",
  description:
    "Estudio de ingeniería tecnológica enfocado en infraestructura, Docker, MLOps e IA privada para PYMEs.",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+52-55-4478-3528",
    contactType: "technical support",
    availableLanguage: ["Spanish", "English"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${gtPlanar.variable} ${gtStandard.variable} ${gtMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body className="min-h-screen bg-[#F5F2EE] text-[#1D1D1D] flex flex-col font-sans selection:bg-[#0056E0]/20 selection:text-[#0056E0] antialiased relative">
        {children}
      </body>
    </html>
  );
}
