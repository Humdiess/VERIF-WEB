import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PENS Cert — Sistem Verifikasi Sertifikat PENS",
  description:
    "Verifikasi keaslian sertifikat digital PENS secara instan. Didukung oleh SHA-256 hashing dan tanda tangan digital RSA untuk verifikasi anti-pemalsuan.",
  keywords: ["certificate", "verification", "pens", "sertifikat", "digital signature", "SHA-256", "politeknik elektronika negeri surabaya"],
  openGraph: {
    title: "PENS Certificate Verification",
    description: "Sistem Verifikasi Sertifikat Internal PENS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
