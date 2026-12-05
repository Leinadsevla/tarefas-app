import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tarefas",
  description: "CRUD de tarefas com Next.js, NextAuth e Neon",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {/* Header lê a sessão (cookies) → precisa de Suspense no Next.js 16 */}
        <Suspense fallback={<header className="header" />}>
          <Header />
        </Suspense>
        <main className="container main">{children}</main>
      </body>
    </html>
  );
}
