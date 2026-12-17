import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next App · Curso Docker",
  description: "Aplicación Next.js de práctica para el curso de Docker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}