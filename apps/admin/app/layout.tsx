import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solo Risk Admin",
  description: "Solo Risk Admin Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
