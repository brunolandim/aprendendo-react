import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aprendendo React com Next.js",
  description: "Projeto para aprender React com Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
