/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Прежняя страница «Изумруд» показывала ту же угловую кухню с островом.
    return [{ source: "/catalog/izumrud", destination: "/catalog/uglovye", permanent: true }];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        // Без includeSubDomains и preload. На HTTP браузер игнорирует HSTS.
        { key: "Strict-Transport-Security", value: "max-age=86400" },
        {
          key: "Content-Security-Policy",
          // Сохраняем возможность проверять карты кликов и Вебвизор в Метрике.
          value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self' https://metrika.yandex.ru https://metrika.yandex.com https://metrica.yandex.com https://*.webvisor.com https://*.webvisor.ru",
        },
      ],
    }];
  },

  // Транспиляция пакетов, которые поставляются как ESM
  transpilePackages: [
    "framer-motion",
    "lucide-react",
  ],

  // Настройка изображений
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // === Оптимизация билда для серверов с ограниченными ресурсами ===

  // Пропускаем проверку TypeScript при билде.
  // TS проверяется локально/в CI командой `tsc --noEmit`.
  // Это экономит ~300-500 МБ RAM и 30-60 сек на сервере.
  typescript: {
    ignoreBuildErrors: true,
  },

  // Уменьшаем потребление памяти при генерации статических страниц
  experimental: {
    workerThreads: false,
    cpus: 1,
  },
};

export default nextConfig;
