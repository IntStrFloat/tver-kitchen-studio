import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { kitchenPlanningExamples } from "@/lib/kitchen-planning-examples";
import { SITE_CONFIG, generateWebPageSchema } from "@/lib/seo";
import { COMMERCIAL_TERMS } from "@/lib/data";

const title = "Цены на кухни на заказ в Твери — состав сметы | Kuhnitver";
const description = "Сравните комплектации прямой, угловой и П-образной кухни. Узнайте, что входит в смету, сколько стоит замер в Твери и как запросить расчёт.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_CONFIG.url}/price` },
  openGraph: {
    title,
    description,
    url: `${SITE_CONFIG.url}/price`,
    siteName: SITE_CONFIG.name,
    locale: "ru_RU",
    type: "website",
    images: [{ url: SITE_CONFIG.defaultOgImage, width: 1200, height: 630, alt: "Как рассчитывается стоимость кухни Kuhnitver" }],
  },
};

const estimateItems = [
  { item: "Размеры и планировка", details: "Длина каждого ряда, высота шкафов, углы, ниши и число модулей." },
  { item: "Корпус и фасады", details: "Материал, покрытие, толщина, цвет и обработка торцов каждого элемента." },
  { item: "Столешница и стеновая панель", details: "Материал, глубина, кромки, стыки, вырезы под мойку и технику." },
  { item: "Фурнитура и наполнение", details: "Конкретные модели петель, направляющих, подъёмников и систем хранения." },
  { item: "Техника, мойка и смеситель", details: "Бытовую технику не предоставляем. Для проекта нужны модели приборов и монтажные схемы. Уточните размеры мойки, место для смесителя и стоимость вырезов." },
  { item: "Доставка и монтаж", details: "Адрес доставки, этаж, наличие лифта, перечень включённых работ и стоимость дополнительных услуг." },
];

const orderTerms = [
  { name: "Замер", details: COMMERCIAL_TERMS.measurementText },
  { name: "Изготовление", details: COMMERCIAL_TERMS.productionText },
  { name: "Доставка", details: COMMERCIAL_TERMS.deliveryText },
  { name: "Монтаж", details: COMMERCIAL_TERMS.installationText },
];

export default function PricePage() {
  return (
    <div className="min-h-screen pt-24">
      <JsonLd data={generateWebPageSchema("Цены на кухни на заказ в Твери", description, `${SITE_CONFIG.url}/price`)} />
      <div className="container-custom">
        <Breadcrumbs items={[{ name: "Цены", url: `${SITE_CONFIG.url}/price` }]} className="mb-8" />
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Цены на кухни на заказ в Твери</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Стоимость кухни рассчитываем индивидуально. Для предварительной сметы подготовьте
            размеры стен, список техники и пожелания по материалам.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-6">
            <Link href="/#quiz" className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90">
              Запросить расчёт кухни
            </Link>
            <a href="#usloviya" className="py-2 text-primary underline underline-offset-4 hover:no-underline">
              Стоимость замера и условия заказа
            </a>
          </div>
        </header>

        <section id="sravnenie" className="mb-16 scroll-mt-28">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Что меняет стоимость кухни</h2>
          <p className="text-muted-foreground max-w-3xl mb-6">
            В этих трёх примерах размеры и комплектации условные. Чтобы увидеть разницу в цене,
            попросите рассчитать два варианта одной кухни, меняя только один элемент.
          </p>
          <div className="grid lg:grid-cols-3 gap-5">
            {kitchenPlanningExamples.map((example) => (
              <article key={example.id} id={example.id} className="premium-card p-5 md:p-6 flex flex-col scroll-mt-28 target:ring-2 target:ring-primary">
                <h3 className="text-xl font-bold mb-3">{example.title}</h3>
                <p className="text-muted-foreground mb-4">{example.estimateScope}</p>
                <p className="border-t border-border pt-4 mb-5">{example.compare}</p>
                <Link href={`/portfolio#${example.id}`} className="mt-auto text-primary underline underline-offset-4 hover:no-underline">
                  Схема и материалы<span className="sr-only"> — {example.title}</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6">
            Обсудить варианты комплектации можно по телефону{" "}
            <a href={`tel:${SITE_CONFIG.phoneClean}`} className="whitespace-nowrap font-semibold text-primary hover:underline">
              {SITE_CONFIG.phone}
            </a>
          </p>
        </section>

        <section id="smeta" className="bg-secondary/30 rounded-3xl p-5 md:p-10 mb-16 scroll-mt-28">
          <h2 className="text-2xl font-bold mb-3">Как проверить смету на кухню</h2>
          <p className="text-muted-foreground mb-4">Сверьте количество, материал и цену каждой позиции. Дополнительные работы попросите указать отдельными строками.</p>
          <dl className="divide-y divide-border">
            {estimateItems.map((row) => (
              <div key={row.item} className="grid md:grid-cols-3 gap-1 md:gap-6 py-4">
                <dt className="font-semibold">{row.item}</dt>
                <dd className="md:col-span-2 text-muted-foreground">{row.details}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="usloviya" className="mb-16 scroll-mt-28">
          <h2 className="text-2xl font-bold mb-3">Замер, изготовление и установка</h2>
          <p className="text-sm text-muted-foreground mb-6">Условия заказа от <time dateTime={COMMERCIAL_TERMS.updatedAt}>{new Date(COMMERCIAL_TERMS.updatedAt).toLocaleDateString("ru-RU", { timeZone: "UTC" })}</time>.</p>
          <dl className="grid md:grid-cols-2 gap-6 mb-6">
            {orderTerms.map((term) => (
              <div key={term.name}>
                <dt className="font-semibold mb-2">{term.name}</dt>
                <dd className="text-muted-foreground">{term.details}</dd>
              </div>
            ))}
          </dl>
          <Link href="/dostavka" className="text-primary underline underline-offset-4 hover:no-underline">
            Тарифы доставки по Тверской области
          </Link>
        </section>

        <section className="mb-16 max-w-3xl">
          <h2 className="text-2xl font-bold mb-4">Погонный метр и стоимость всей кухни</h2>
          <p className="text-muted-foreground mb-4">Если продлить верхние шкафы до потолка, длина кухни в погонных метрах останется прежней. А площадь фасадов и расход материала увеличатся. Поэтому при сравнении цены за метр уточняйте высоту и глубину шкафов, наполнение и материал столешницы.</p>
          <Link href="/blog/skolko-stoit-kuhnya-na-zakaz-2026" className="text-primary hover:underline">Подробнее о том, как сравнить расчёты кухонь</Link>
        </section>

        <div className="text-center py-12 px-6 bg-primary/5 rounded-3xl mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Получите предварительный расчёт</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Укажите планировку, примерную длину кухни и бюджет. Менеджер свяжется с вами, чтобы уточнить размеры и комплектацию.</p>
          <Link href="/#quiz" className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">Получить предварительный расчёт</Link>
        </div>
      </div>
    </div>
  );
}
