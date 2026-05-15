import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import ButtonHoverSound from "@/components/ButtonHoverSound";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "TDI Staffs | Premium AI Staff Augmentation",
  description:
    "TDI Staffs embeds battle tested AI professionals into your team so you can ship faster without hiring delays or HR overhead."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${montserrat.className} antialiased`}>
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <ButtonHoverSound />
      </body>
    </html>
  );
}
