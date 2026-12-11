import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Supplier Registration Form — Yathartha Yantra Udyog",
  description:
    "Supplier Registration Form for Yathartha Yantra Udyog with structured sections, field tags, and guidance hints.",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased min-h-screen bg-[#eef2f6] text-slate-900">
        {children}
      </body>
    </html>
  );
}
