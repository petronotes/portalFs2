import type { Metadata } from "next";
import "./globals.css";

const siteUrl = new URL(
  `${(process.env.NEXT_PUBLIC_SITE_URL ?? "https://fs-portal-home.av-akinshin.chatgpt.site").replace(/\/$/, "")}/`,
);
const socialImageUrl = new URL("og.png", siteUrl).toString();
const faviconUrl = new URL("favicon.svg", siteUrl).toString();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Портал функциональных сообществ РН-ГИР",
  description: "Персональная рабочая страница участника функционального сообщества РН-ГИР.",
  openGraph: {
    title: "Портал функциональных сообществ РН-ГИР",
    description: "Эксперты, знания и события в одном месте.",
    images: [{ url: socialImageUrl, width: 1200, height: 630, alt: "Портал функциональных сообществ РН-ГИР" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Портал функциональных сообществ РН-ГИР",
    description: "Эксперты, знания и события в одном месте.",
    images: [socialImageUrl],
  },
  icons: { icon: faviconUrl, shortcut: faviconUrl },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
