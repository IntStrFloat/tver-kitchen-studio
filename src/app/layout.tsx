import type { Metadata } from "next";
import Providers from "@/components/Providers";
import JsonLd from "@/components/seo/JsonLd";
import { kitchenStyles } from "@/lib/data";
import { YM_COUNTER_IDS } from "@/lib/analytics";
import AnalyticsListener from "@/components/AnalyticsListener";
import Script from "next/script";
import {
  SITE_CONFIG,
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateSiteNavigationSchema,
  generateLocalBusinessSchema,
  generateServiceSchema,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  keywords:
    "кухни на заказ Тверь, кухни от производителя Тверь, кухни Тверь цены, кухонный гарнитур Тверь, кухни Тверская область",
  authors: [{ name: "Kuhnitver" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: [
      "99aXy2XdjB2Jw09DwzV43zwq7ZxIyvvJJw4Fz1zR2NA",
      "5q4idJBilfGkRFio9xSB6-jT2wsFgVt4EUuNSoLk8Bg",
    ],
    yandex: "e37b9b2b71291f43",
  },
  alternates: {
    canonical: "https://kuhnitver.ru/",
  },
  openGraph: {
    type: "website",
    url: "https://kuhnitver.ru/",
    siteName: "Kuhnitver",
    locale: "ru_RU",
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    images: [
      {
        url: SITE_CONFIG.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Kuhnitver — кухни на заказ в Твери",
      },
    ],
  },
  // Next.js наследует заголовок, описание и изображение из Open Graph текущей страницы.
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <JsonLd data={generateOrganizationSchema()} />
        <JsonLd data={generateWebSiteSchema()} />
        <JsonLd data={generateSiteNavigationSchema()} />
        <JsonLd data={generateLocalBusinessSchema()} />
        <JsonLd data={generateServiceSchema(kitchenStyles)} />
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <link rel="preload" href="/fonts/inter-cyrillic-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://mc.yandex.ru" />
        <link rel="dns-prefetch" href="https://mc.yandex.ru" />
        <script id="analytics-queues" dangerouslySetInnerHTML={{ __html: `
          window.ym = window.ym || function(){ (window.ym.a = window.ym.a || []).push(arguments); };
          window.ym.l = Date.now();
          ${JSON.stringify(YM_COUNTER_IDS)}.forEach(function(id) {
            window.ym(id, "init", {
              ssr: true, webvisor: true, clickmap: true, ecommerce: "dataLayer",
              referrer: document.referrer, url: location.href,
              accurateTrackBounce: true, trackLinks: true
            });
          });
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
          window.gtag("js", new Date());
          window.gtag("config", "G-Z45D1032QK");
        ` }} />

      </head>
      <body className="font-sans antialiased">
        <noscript><style>{`[style*="opacity:0"], [style*="opacity: 0"] { opacity: 1 !important; transform: none !important; } [data-state="closed"][role="region"] { height: auto !important; display: block !important; }`}</style></noscript>
        <AnalyticsListener />
        <Providers>{children}</Providers>

        {/* Библиотеки загружаются асинхронно, очереди уже готовы к первому эффекту. */}
        <Script src="https://mc.yandex.ru/metrika/tag.js?id=106971287" strategy="afterInteractive" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-Z45D1032QK" strategy="afterInteractive" />
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://mc.yandex.ru/watch/106971287"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://mc.yandex.ru/watch/110021238"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>


      </body>
    </html>
  );
}
