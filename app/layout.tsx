import type { Metadata } from "next";
import { fontVariables } from "@/lib/brand/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Аврора — звіти",
  description: "Генератор брендованих звітів Аврора Мультимаркет",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className={`${fontVariables} antialiased`}>{children}</body>
    </html>
  );
}
