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
  title: "PotFury – Report Potholes",
  description: "PotFury: Report, view, and collaborate on pothole repairs in your area.",
};

import { ErrorAlertProvider } from "../context/ErrorAlertContext";
import Image from "next/image";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ErrorAlertProvider>
          <header className="p-4 text-center bg-white/25 backdrop-blur-md text-black fixed top-0 left-0 w-full z-[1000]">
            <div className="max-w-3xl mx-auto flex items-center gap-3 px-4">
              <Image src="/logo.png" alt="PotFury Logo" width={40} height={40} className="h-10 w-10 object-contain" priority />
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight select-none">
                PotFury
              </h1>
            </div>
          </header>
          {children}
        </ErrorAlertProvider>
      </body>
    </html>
  );
}
