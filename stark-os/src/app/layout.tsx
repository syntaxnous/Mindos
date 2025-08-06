import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CommandBusProvider } from "@/contexts/CommandBusProvider";
import { WindowManagerProvider } from "@/contexts/WindowManagerProvider";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "STARK OS",
  description: "A plugin-based, dynamic manifest Operating System UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${geistMono.variable} antialiased`}
      >
        <CommandBusProvider>
          <WindowManagerProvider>
            {children}
          </WindowManagerProvider>
        </CommandBusProvider>
      </body>
    </html>
  );
}
