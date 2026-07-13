import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Transportadora | Gestão de Rotas e Financeiro",
  description: "Sistema de gestão de rotas, motoristas e financeiro para transportadoras",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
