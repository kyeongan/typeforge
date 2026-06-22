import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeForge — Sharpen your TypeScript, ten minutes a day",
  description:
    "A daily hands-on TypeScript workout. Type real code by hand, fix bugs, and keep your skills sharp — ten minutes a day. Progress saved in your browser.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
