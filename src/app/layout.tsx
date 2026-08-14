import type { Metadata } from "next";
import { Anton } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

export const metadata: Metadata = {
  title: "Lumina - Product Showcase",
  description: "Discover our amazing products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={anton.variable}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
