import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Zeus.ai - Разработка AI Чат-ботов для Бизнеса",
  description: "Премиальная разработка AI менеджеров и чат-ботов с гарантией окупаемости.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Zeus.ai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`font-sans antialiased text-text-main bg-background overflow-x-hidden pb-16 md:pb-0`}>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
          <BottomNav />
        </SmoothScroll>
      </body>
    </html>
  );
}
