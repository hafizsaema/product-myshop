import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Shop",
  description: "Product listing page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ margin: 0, background: "#fff", color: "#111" }}>

        <nav style={{
          padding: "16px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #eee",
        }}>
          <div style={{ fontWeight: 600, fontSize: "16px", letterSpacing: "0.05em" }}>
            MY SHOP
          </div>
          <div style={{ display: "flex", gap: "28px" }}>
            <Link href="/" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>Home</Link>
            <Link href="/about" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>About</Link>
            <Link href="/contact" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>Contact</Link>
          </div>
          <div style={{ display: "flex", gap: "16px" }}>
            <Link href="/login" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>Login</Link>
            <Link href="/register" style={{
              textDecoration: "none",
              color: "#fff",
              background: "#111",
              fontSize: "14px",
              padding: "6px 16px",
              borderRadius: "6px",
            }}>Register</Link>
          </div>
        </nav>

        {children}

        <footer style={{
          borderTop: "1px solid #eee",
          padding: "20px",
          textAlign: "center",
          color: "#999",
          fontSize: "13px",
        }}>
          Prince Of Songkhla University, Surat Thani Campus
        </footer>

      </body>
    </html>
  );
}