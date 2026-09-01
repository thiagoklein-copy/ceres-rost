import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://isadorapoggetti.com.br"),
  title: {
    default:
      "Isadora Poggetti | Psicóloga Clínica em Canoas — TCC e Avaliação Psicológica",
    template: "%s | Isadora Poggetti",
  },
  description:
    "Psicoterapia baseada em evidências (TCC) para adolescentes e adultos e Avaliação Psicológica para todas as idades. Atendimento presencial em Canoas/RS e online. CRP 07/41867.",
  keywords: [
    "psicóloga Canoas",
    "terapia cognitivo comportamental",
    "TCC Canoas",
    "avaliação psicológica",
    "psicoterapia online",
    "Isadora Poggetti",
    "psicóloga adolescentes adultos",
  ],
  authors: [{ name: "Isadora Poggetti" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://isadorapoggetti.com.br",
    siteName: "Isadora Poggetti",
    title:
      "Isadora Poggetti | Psicóloga Clínica — TCC e Avaliação Psicológica",
    description:
      "Perguntas certas abrem caminhos certos. Psicoterapia baseada em evidências e Avaliação Psicológica em Canoas ou online.",
    // TODO: adicionar /public/og-image.jpg (1200x630) com foto/marca real
  },
  twitter: {
    card: "summary_large_image",
    title: "Isadora Poggetti | Psicóloga Clínica",
    description:
      "Psicoterapia TCC e Avaliação Psicológica em Canoas. Presencial e online.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">
        <Header />
        <main>{children}</main>
        <WhatsAppButton />
      </body>
    </html>
  );
}
