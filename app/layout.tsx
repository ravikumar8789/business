import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Websites for local businesses in Kolkata · Ravi Kumar",
  description: "Simple, fast websites for shops, gyms and cafes in Kolkata.",
  // Demos use real business names, so keep the whole site out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
