import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Delta Labs",
  description:
    "Boutique quantitative engineering and AI systems consulting for finance, automation, and decision intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
