import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenRoute Logistics",
  description: "Enterprise Operations Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-dark-bg text-primary-text font-sans">
        {children}
      </body>
    </html>
  );
}
