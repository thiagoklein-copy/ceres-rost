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
  metadataBase: new URL("https://ceresrost.com.br"),
  title: {
    default:
      "Ceres Baumgarten Rost | Psicóloga Clínica em Novo Hamburgo",
    template: "%s | Ceres Baumgarten Rost",
  },
  description:
    "Psicoterapia de orientação psicanalítica para crianças, adolescentes e adultos. 17 anos de experiência em Novo Hamburgo. CRP 07/16792. Atendimento presencial e online.",
  keywords: [
    "psicóloga Novo Hamburgo",
    "psicoterapia psicanalítica",
    "terapia infantil",
    "psicóloga crianças adolescentes adultos",
    "Ceres Baumgarten Rost",
    "Unipsico Vale dos Sinos",
  ],
  authors: [{ name: "Ceres Baumgarten Rost" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://ceresrost.com.br",
    siteName: "Ceres Baumgarten Rost",
    title: "Ceres Baumgarten Rost | Psicóloga Clínica em Novo Hamburgo",
    description:
      "Um espaço de escuta para você se encontrar. Psicoterapia de orientação psicanalítica para crianças, adolescentes e adultos.",
    // TODO: adicionar /public/og-image.jpg (1200x630) com foto/marca real
  },
  twitter: {
    card: "summary_large_image",
    title: "Ceres Baumgarten Rost | Psicóloga Clínica",
    description:
      "Psicoterapia de orientação psicanalítica em Novo Hamburgo. Presencial e online.",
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
