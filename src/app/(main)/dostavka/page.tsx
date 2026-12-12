import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG, generateWebPageSchema } from "@/lib/seo";
import { cities, COMMERCIAL_TERMS } from "@/lib/data";

const title = "Доставка и установка кухонь в Твери и области";
const description = "Доставка по Твери и монтаж входят в стоимость кухни. Сравните тарифы по городам Тверской области и узнайте, как согласовать подъём и подключения.";
export const metadata: Metadata = {
  title: `${title} | Kuhnitver`,
  description,
  alternates: { canonical: `${SITE_CONFIG.url}/dostavka` },
  openGraph: {
    title, description, url: `${SITE_CONFIG.url}/dostavka`,
    siteName: SITE_CONFIG.name, locale: SITE_CONFIG.locale, type: "website",
    images: [{ url: SITE_CONFIG.defaultOgImage, width: 1200, height: 630, alt: title }],
  },
};

export default function DostavkaPage() {
  return (
    <div className="min-h-screen pt-24">
      <JsonLd data={generateWebPageSchema(title, description, `${SITE_CONFIG.url}/dostavka`)} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", "@id": `${SITE_CONFIG.url}/dostavka#service`,
        name: title, description,
        url: `${SITE_CONFIG.url}/dostavka`, provider: { "@id": `${SITE_CONFIG.url}/#localbusiness` },
        areaServed: cities.map((city) => ({ "@type": "City", name: city.name })),
      }} />
      <div className="container-custom">
        <Breadcrumbs items={[{ name: "Доставка и установка", url: `${SITE_CONFIG.url}/dostavka` }]} className="mb-8" />
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Доставка и установка кухонь</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{description}</p>
        </header>
        <section className="mb-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Стоимость доставки по городам</h2>
          <div className="premium-card overflow-x-auto">
            <table className="w-full text-sm md:text-base">
              <caption className="p-4 text-left text-muted-foreground">
                {COMMERCIAL_TERMS.deliveryTimeLabel}. Точную стоимость по вашему адресу, разгрузку и подъём согласуем до заказа.
              </caption>
              <thead><tr className="bg-secondary/50">
                <th scope="col" className="p-4 text-left">Город</th>
                <th scope="col" className="p-4 text-right">Доставка</th>
              </tr></thead>
              <tbody>{cities.map((city) => <tr key={city.slug} className="border-t border-border">
                <th scope="row" className="p-4 text-left font-medium"><Link href={`/kuhni/${city.slug}`} className="text-primary hover:underline">{city.name}</Link></th>
                <td className="p-4 text-right tabular-nums">{city.deliveryCost}</td>
              </tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 text-muted-foreground">Для адреса за пределами указанных городов уточните стоимость по телефону <a href={`tel:${SITE_CONFIG.phoneClean}`} className="text-primary whitespace-nowrap hover:underline">{SITE_CONFIG.phone}</a>.</p>
        </section>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { title: "Замер и выезд", text: COMMERCIAL_TERMS.measurementText },
            { title: "Изготовление", text: COMMERCIAL_TERMS.productionText },
            { title: "Монтаж", text: COMMERCIAL_TERMS.installationText },
          ].map((item) => <section key={item.title} className="premium-card p-6">
            <h2 className="text-xl font-semibold mb-3">{item.title}</h2>
            <p className="text-muted-foreground">{item.text}</p>
          </section>)}
        </div>
        <section className="bg-secondary/30 rounded-3xl p-8 md:p-12 mb-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Что согласовать перед доставкой</h2>
          <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
            <li>Адрес, возможность подъезда и место разгрузки.</li>
            <li>Этаж, лифт, размеры проходов, условия подъёма крупных деталей.</li>
            <li>Готовность стен, пола и коммуникаций, перечень встроенной техники.</li>
            <li>Отдельные работы: подключения, вырезы, демонтаж и вывоз упаковки.</li>
            <li>Дата доставки, дата монтажа, порядок осмотра и приёмки.</li>
          </ul>
          <Link href="/price" className="inline-block mt-6 text-primary hover:underline">Как сравнить комплектации и проверить смету →</Link>
        </section>
        <section className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl font-bold mb-4">Гарантия и обращение после установки</h2>
          <p className="text-muted-foreground">{COMMERCIAL_TERMS.warrantyText}</p>
          <Link href="/contacts" className="inline-block text-primary hover:underline mt-4">Контакты для обращения →</Link>
        </section>
        <div className="text-center py-10 mb-12">
          <h2 className="text-2xl font-bold mb-4">Уточнить доставку в ваш город</h2>
          <a href={`tel:${SITE_CONFIG.phoneClean}`} className="inline-flex px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium">{SITE_CONFIG.phone}</a>
          <p className="text-sm text-muted-foreground mt-4">Страница обновлена <time dateTime="2026-12-12">12 декабря 2026 года</time>. Стоимость фиксируем в согласованной смете.</p>
        </div>
      </div>
    </div>
  );
}
