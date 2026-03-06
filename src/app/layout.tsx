import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Delta Labs",
  description: "Delta Labs designs intelligent systems and AI-native software.",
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
