import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "H Star Barber — Barbería en Pinto (Madrid)",
  description:
    "H Star Barber: corte de barba, afeitado de cabeza y afeitado con toalla caliente en Pinto (Madrid). Reserva tu cita por WhatsApp.",
  openGraph: {
    title: "H Star Barber",
    description:
      "Corte de barba, afeitado de cabeza y afeitado con toalla caliente en Pinto (Madrid). Reserva tu cita por WhatsApp.",
    locale: "es_ES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
