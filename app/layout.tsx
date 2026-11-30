import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kralo.tech"),
  title: {
    default: "KRALO | Ingeniería de Software, Nube & MLOps para PYMEs",
    template: "%s | KRALO Tech Studio",
  },
  description:
    "Implementación tecnológica avanzada: arquitecturas cloud serverless, microservicios, pipelines de MLOps con IA privada y automatización de procesos para empresas en expansión.",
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
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
    "Empresa de consultoría e ingeniería técnica especializada en Cloud, Microservicios, MLOps e Inteligencia Artificial para PYMEs.",
  sameAs: [
    "https://github.com/kralo",
    "https://linkedin.com/company/kralo-tech",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "contacto@kralo.tech",
    contactType: "technical support",
    availableLanguage: ["Spanish", "English"],
  },
};

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "KRALO Tech Studio",
  url: "https://kralo.tech",
  image: "https://kralo.tech/assets/kralo-logo-symbol.svg",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressCountry: "MX",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de Ingeniería KRALO",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Arquitectura Cloud & Microservicios",
          description: "Diseño serverless, Docker, Terraform y optimización de costos AWS/GCP.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "MLOps & Inteligencia Artificial Práctica",
          description: "Pipelines RAG privados, bases vectoriales e inferencia de baja latencia.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tech Marketing & Growth Automation",
          description: "Tracking server-side CAPI y sincronización automática CRM / WhatsApp.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Modernización de Software Legacy & APIs",
          description: "Capas de API modernas y refactorización modular con Strangler Pattern.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
        />
      </head>
      <body className="min-h-screen bg-white text-slateDark-900 flex flex-col font-sans selection:bg-docker-100 selection:text-docker-700 antialiased">
        {children}
      </body>
    </html>
  );
}
