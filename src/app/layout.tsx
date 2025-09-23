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


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>TokPay - One Platform for Every Digital Asset Transaction</title>
        <meta
          name="description"
          content="Send money worldwide, invest in T-Bills, and manage your fiat securely with TokPay's all-in-one digital wallet."
        />
        <meta
          name="keywords"
          content="TokPay, digital wallet, fiat management, T-Bills, money transfer, stablecoin on/off ramp, global payments"
        />
        <meta name="author" content="TokPay" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
