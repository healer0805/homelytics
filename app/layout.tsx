import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Homelytics - Smart Home Valuations",
  description: "AI-inspired home valuation platform powered by comparable sales.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


