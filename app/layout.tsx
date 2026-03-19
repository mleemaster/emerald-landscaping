import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emerald Landscaping",
  description:
    "Professional landscaping and lawn care services. Transforming outdoor spaces with expert design, maintenance, and care.",
  openGraph: {
    title: "Emerald Landscaping",
    description:
      "Professional landscaping and lawn care services. Transforming outdoor spaces with expert design, maintenance, and care.",
    images: [
      {
        url: "/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Emerald Landscaping — Beautiful garden landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emerald Landscaping",
    description:
      "Professional landscaping and lawn care. Transforming outdoor spaces.",
    images: [
      "/hero.jpg",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-emerald-950 text-white antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
