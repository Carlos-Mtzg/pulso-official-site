import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pulso",
  description:
    "Registra tus caminatas y carreras con GPS, revive cada ruta en 3D y comparte tus logros.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
