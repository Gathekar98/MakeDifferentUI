import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MakeDifferent UI — Build beyond the default",
  // Absolute base for the share image; Next.js picks a fallback when unset.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  description: "Explore visual design concepts and build more original interfaces.",
  openGraph: { type: "website", siteName: "MakeDifferent" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
