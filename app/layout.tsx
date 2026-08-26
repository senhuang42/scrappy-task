import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scrappy — $20, one task",
  description:
    "Pay $20 USDC on Base via x402, describe a job, Scrappy does it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
