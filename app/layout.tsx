import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LukeOS - Kids Desktop",
  description: "A playful web-based desktop environment for children",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
        {children}
      </body>
    </html>
  );
}

