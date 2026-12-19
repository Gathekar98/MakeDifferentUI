import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MakeDifferent UI — Build beyond the default",
  description: "Explore visual design concepts and build more original interfaces.",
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
