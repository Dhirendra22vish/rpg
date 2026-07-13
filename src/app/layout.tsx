import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "🎀 Vivek's Pookie Birthday File 💖",
  description: "A highly confidential, bubblegum-pink, and extremely cute investigation into our tall, shy friend.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fredoka.className}>
      <body>{children}</body>
    </html>
  );
}

