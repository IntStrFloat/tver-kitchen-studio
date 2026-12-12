import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG, formatTitleWithBrand, generateCollectionPageSchema } from "@/lib/seo";
import { kitchenStyles } from "@/lib/data";

const title = "Каталог кухонь на заказ в Твери";
const description = "Сравните прямые, угловые и П-образные кухни. Посмотрите идеи оформления, выберите материалы и узнайте, какие размеры нужны для расчёта.";
const groups = [
  {
    id: "planirovki",
    heading: "Планировка и размер",
    items: kitchenStyles.filter((style) => style.group === "layout"),
    columns: "lg:grid-cols-4",
    sizes: "(min-width: 1280px) 286px, (min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    id: "stili",
    heading: "Стиль и цвет",
    items: kitchenStyles.filter((style) => style.group === "design"),
    columns: "lg:grid-cols-3",
    sizes: "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  },
];

export const metadata: Metadata = {
  title: formatTitleWithBrand(title),
  description,
  alternates: {
    canonical: `${SITE_CONFIG.url}/catalog`,
  },
  openGraph: {
    title: formatTitleWithBrand(title),
    description,
    url: `${SITE_CONFIG.url}/catalog`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: SITE_CONFIG.defaultOgImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
};

export default function CatalogPage() {
  return (
    <div className="min-h-screen pt-24">
      <JsonLd
        data={generateCollectionPageSchema(
          title,
          description,
          `${SITE_CONFIG.url}/catalog`,
          groups.flatMap((group) => group.items.map((style) => ({
            name: style.heading ?? style.name,
            url: `${SITE_CONFIG.url}/catalog/${style.slug}`,
          }))),
        )}
      />

      <div className="container-custom">
        <Breadcrumbs
          items={[
            { name: "Каталог кухонь", url: `${SITE_CONFIG.url}/catalog` },
          ]}
          className="mb-8"
        />

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Начните с расположения шкафов или выберите отделку. Например,
            угловую кухню можно сделать с белыми фасадами или в стиле лофт.
          </p>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto mt-4">
            На фото и иллюстрациях показаны идеи оформления. Стоимость рассчитаем по вашим размерам и комплектации.
          </p>
          <nav aria-label="Разделы каталога" className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-primary font-medium">
            {groups.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="py-1 underline underline-offset-4 hover:no-underline">{group.heading}</a>
            ))}
            <Link href="/price#sravnenie" className="py-1 underline underline-offset-4 hover:no-underline">Сравнение комплектаций</Link>
          </nav>
        </div>

        {groups.map((group) => (
          <section key={group.id} id={group.id} className="mb-16 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{group.heading}</h2>
            <div className={`grid md:grid-cols-2 ${group.columns} gap-6`}>
              {group.items.map((style, index) => (
                <Link key={style.id} href={`/catalog/${style.slug}`} className="group premium-card overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Image
                      src={style.image}
                      alt={style.imageAlt}
                      width={600}
                      height={450}
                      sizes={group.sizes}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading={index === 0 && group.id === "planirovki" ? "eager" : "lazy"}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-2">{style.heading ?? style.name}</h3>
                    <p className="text-muted-foreground text-sm">{style.description}</p>
                  </div>
                </Link>
              ))}
            </div>
            {group.id === "planirovki" && (
              <Link href="/catalog/malenkie#sravnenie-planirovok" className="inline-block mt-5 text-primary underline underline-offset-4 hover:no-underline">
                Сравнить прямую и угловую кухню на плане одной комнаты
              </Link>
            )}
          </section>
        ))}

        <div className="text-center px-5 py-12 bg-secondary/30 rounded-3xl mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Как рассчитать стоимость кухни?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Подготовьте длину стен и список техники. В заявке выберите форму кухни,
            а материалы и наполнение обсудите с менеджером.
          </p>
          <Link
            href="/#quiz"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Получить предварительный расчёт
          </Link>
        </div>
      </div>
    </div>
  );
}
