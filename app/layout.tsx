import type { Metadata } from "next";
import { config } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: "Cledson Cred — Transforme o limite do cartão em dinheiro",
  description:
    "Transforme o limite do seu cartão de crédito em dinheiro com simulação rápida pelo WhatsApp. Atendimento no Povoado Linda França, em Porto da Folha/SE. Faça sua simulação com a Cledson Cred.",
  keywords: [
    "transformar limite do cartão em dinheiro",
    "crédito no cartão",
    "simulação de crédito",
    "Cledson Cred",
    "crédito Porto da Folha",
    "crédito Povoado Linda França",
    "crédito Sergipe",
    "dinheiro no cartão de crédito",
  ],
  openGraph: {
    title: "Cledson Cred — Transforme seu crédito em dinheiro na hora",
    description:
      "Faça uma simulação rápida pelo WhatsApp e saiba quanto do limite do seu cartão pode virar dinheiro.",
    type: "website",
    locale: "pt_BR",
    siteName: "Cledson Cred",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: config.nome,
  description:
    "Simulação para transformar o limite do cartão de crédito em dinheiro, com atendimento pelo WhatsApp.",
  telephone: "+55-79-99638-5417",
  url: config.siteUrl,
  sameAs: [config.instagramUrl],
  areaServed: { "@type": "City", name: "Porto da Folha" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Porto da Folha",
    addressRegion: "SE",
    addressCountry: "BR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-79-99638-5417",
    contactType: "customer service",
    availableLanguage: "Portuguese",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
