import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "MO Marketplace",
  description: "..."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 antialiased flex items-center justify-center">{children}</body>
    </html>
  );
}