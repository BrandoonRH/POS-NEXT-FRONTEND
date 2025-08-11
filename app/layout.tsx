import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

 const oufit = Outfit({subsets: ['latin']}); 



export const metadata: Metadata = {
  title: "POST - Next",
  description: "Punto de Venta",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${oufit.className} bg-gray-200`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
