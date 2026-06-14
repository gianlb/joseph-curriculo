import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mentora — Mentoria de Carreira para Profissionais de Tecnologia",
  description:
    "Mentoria personalizada para ajudar profissionais a entrar, crescer e se destacar na indústria de tecnologia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
