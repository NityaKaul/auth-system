import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";  // ✅ Import Inter font

// Load the Inter font
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Space Auth App",
  description: "Authentication system with Next.js and Firebase",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* ✅ Apply font to the entire app */}
      <body className={inter.className}>{children}</body>
    </html>
  );
}
