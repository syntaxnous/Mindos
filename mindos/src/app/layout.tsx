import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MindOSProvider } from '@/context/MindOSContext';

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MindOS - AI-First VisionOS Operating System",
  description: "A fully functional, AI-First, VisionOS-style operating system interface with advanced apps and seamless window management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${geistMono.variable} antialiased overflow-hidden`}
      >
        <MindOSProvider>
          {children}
        </MindOSProvider>
      </body>
    </html>
  );
}
