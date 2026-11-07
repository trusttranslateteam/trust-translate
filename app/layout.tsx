import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Noto_Sans } from "next/font/google";
import { getSiteContent } from "@/lib/sanity";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();
  const title = site.id.seoTitle || "TRUST Translate | Terjemahkan dengan Percaya Diri";
  const description =
    site.id.seoDescription ||
    "TRUST Translate melayani penerjemahan dokumen umum, akademik, hukum, serta website dan aplikasi.";

  return {
    title,
    description,
    applicationName: `${site.brandName} ${site.brandSuffix}`.trim(),
    keywords: [
      "TRUST Translate", "jasa translate", "penerjemahan dokumen",
      "academic translation", "legal translation", "website translation",
    ],
    openGraph: { title, description, type: "website", locale: "id_ID" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F4C5C",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={notoSans.variable}>{children}</body>
    </html>
  );
}
