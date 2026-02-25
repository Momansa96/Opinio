import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ConditionalFooter } from "@/components/conditional-footer";
import { Toaster } from "@/components/ui/sonner";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Opino - Sondages 100% Anonymes",
  description: "La plateforme la plus simple pour donner votre avis, de manière totalement anonyme.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${plusJakartaSans.variable} font-sans antialiased flex flex-col min-h-screen`}>
        <main className="flex-1">
          {children}
        </main>
        <ConditionalFooter />
        <Toaster />
      </body>
    </html>
  );
}
