import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hotel Manang Marsyangdi | Upper Pisang, Manang",
  description:
    "Experience family-operated Himalayan hospitality in Upper Pisang on the Annapurna Circuit.",
  openGraph: {
    title: "Hotel Manang Marsyangdi",
    description:
      "Your Himalayan home in Upper Pisang, Manang, Nepal.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
