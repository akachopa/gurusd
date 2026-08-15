import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PwaRegister } from "@/components/pwa-register";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "GuruSD AI — Asisten Mengajar untuk Guru Sekolah Dasar",
  description: "Dari topik menjadi kegiatan belajar siap mengajar dalam hitungan menit.",
  applicationName: "GuruSD AI",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "GuruSD AI",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E4B8E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
