import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import "./globals.css";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Rapid MVP Starter";
const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const appDescription =
  "A reusable Next.js + Supabase starter template for launching MVP web services quickly.";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: appName,
    template: `%s | ${appName}`,
  },
  description: appDescription,
  openGraph: {
    title: appName,
    description: appDescription,
    url: appUrl,
    siteName: appName,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: appName,
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="site-container flex-1 py-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
