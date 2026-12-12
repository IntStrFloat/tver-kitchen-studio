import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/seo";
import { cities, kitchenStyles, COMMERCIAL_TERMS, type City } from "@/lib/data";

interface Props {
  params: Promise<{ city: string }>;
}

const tverTitle = "Замер, доставка и установка кухни в Твери";

function serviceDescription(city: City) {
  return city.slug === "tveri"
    ? `Замер кухни в Твери. ${city.description}`
    : `Доставка кухни из Твери в ${city.name} — ${city.deliveryCost}. ${city.description}`;
}

export async function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = cities.find((c) => c.slug === slug);
  if (!city) return {};
  const isTver = city.slug === "tveri";
  const title = isTver ? tverTitle : `Кухни на заказ ${city.nameIn} от производителя`;
  const description = serviceDescription(city);

  return {
    title: `${title} | Kuhnitver`,
    description,
    alternates: {
      canonical: `${SITE_CONFIG.url}/kuhni/${city.slug}`,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_CONFIG.url}/kuhni/${city.slug}`,
      // Next.js сливает openGraph поверхностно: если задан свой блок без
      // images, картинка из layout НЕ наследуется. Поэтому указываем явно —
      // иначе у восьми гео-лендингов не было бы og:image в сниппете/при шеринге.
      images: [
        {
          url: SITE_CONFIG.defaultOgImage,
          width: 1200,
          height: 630,
          alt: `${title} — Kuhnitver`,
        },
      ],
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = cities.find((c) => c.slug === slug);
  if (!city) notFound();
  const isTver = city.slug === "tveri";

  // Городская страница описывает УСЛУГУ (производство и доставка кухонь),
  // которую оказывает наш единственный физический бизнес в Твери, а не
  // отдельную «организацию в этом городе». Поэтому используем Service с
  // provider → канонический #localbusiness (он же в layout/contacts с полным
  // адресом в Твери) и areaServed → город. Так гео-сигнал остаётся, но мы не
  // плодим восемь LocalBusiness с одним брендом и телефоном без реального
  // адреса — для Яндекса такие карточки выглядят недостоверными (фрагментация
  // NAP), а добросовестность компании — отдельный фактор ранжирования.
  const cityServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isTver ? tverTitle : `Кухни на заказ ${city.nameIn} — производство, доставка и установка`,
    description: serviceDescription(city),
    serviceType: isTver ? "Замер, доставка и установка кухни" : "Производство кухонь на заказ",
    url: `${SITE_CONFIG.url}/kuhni/${city.slug}`,
    provider: { "@id": `${SITE_CONFIG.url}/#localbusiness` },
    areaServed: {
      "@type": "City",
      name: city.name,
    },
  };

  return (
    <div className="min-h-screen pt-24">
      <JsonLd data={cityServiceSchema} />

      <div className="container-custom">
        <Breadcrumbs
          items={[
            {
              name: isTver ? "Замер и доставка в Твери" : `Кухни ${city.nameIn}`,
              url: `${SITE_CONFIG.url}/kuhni/${city.slug}`,
            },
          ]}
          className="mb-8"
        />

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {isTver ? tverTitle : <>Кухни на заказ {city.nameIn}<span className="text-primary"> от производителя</span></>}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {!isTver && `Изготавливаем кухни в Твери и доставляем в ${city.name}. `}
            {city.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="premium-card p-6 text-center">
            <div className="text-xl font-bold text-primary mb-2">
              {city.deliveryCost}
            </div>
            <div className="text-muted-foreground">стоимость доставки</div>
          </div>
          <div className="premium-card p-6 text-center">
            <div className="text-xl font-bold text-primary mb-2">
              от {COMMERCIAL_TERMS.minProductionWorkingDays} рабочих дней
            </div>
            <div className="text-muted-foreground">на изготовление после подписания договора и утверждения проекта</div>
          </div>
          <div className="premium-card p-6 text-center">
            <div className="text-xl font-bold text-primary mb-2">
              {city.deliveryTime}
            </div>
            <div className="text-muted-foreground">доставку и монтаж планируем отдельно</div>
          </div>
        </div>

        <section className="max-w-4xl mx-auto mb-10 bg-secondary/30 rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-4">{city.preparationTitle}</h2>
          <ol className="list-decimal pl-5 space-y-4 text-muted-foreground">
            {city.preparation.map((step) => <li key={step}>{step}</li>)}
          </ol>
          {isTver && (
            <p className="text-muted-foreground mt-6">
              Перед визитом в <Link href="/contacts" className="text-primary hover:underline">студию</Link> по адресу {SITE_CONFIG.address.locality}, {SITE_CONFIG.address.street} согласуйте встречу и наличие нужных образцов.
            </p>
          )}
          <div className="flex flex-wrap gap-x-5 gap-y-3 mt-5">
            <Link href="/blog/zamer-kuhni-v-tveri-chto-podgotovit" className="text-primary hover:underline">Чек-лист для замера</Link>
            <Link href="/price" className="text-primary hover:underline">Что входит в смету</Link>
            <Link href="/dostavka" className="text-primary hover:underline">Условия доставки и монтажа</Link>
          </div>
        </section>

        <section className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl font-bold mb-5">Условия заказа {city.nameIn}</h2>
          <dl className="space-y-5">
            {[
              ["Замер", COMMERCIAL_TERMS.measurementText],
              ["Установка", COMMERCIAL_TERMS.installationText],
              ["Гарантия", COMMERCIAL_TERMS.warrantyText],
            ].map(([label, text]) => (
              <div key={label} className="grid sm:grid-cols-[8rem_1fr] gap-1 sm:gap-4">
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">
            Идеи для оформления кухни
          </h2>
          <p className="text-muted-foreground text-center mb-6">Иллюстрации помогут выбрать стиль. Материалы и наполнение подберём по плану помещения.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {kitchenStyles.slice(0, 6).map((style) => (
              <Link
                key={style.id}
                href={`/catalog/${style.slug}`}
                className="group premium-card overflow-hidden"
              >
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={style.image}
                    alt={`Пример оформления кухни «${style.name}»`}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{style.name}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-6">
            <Link href="/catalog" className="text-primary hover:underline">Все стили и планировки</Link>
            <Link href="/portfolio" className="text-primary hover:underline">Фото и примеры комплектаций</Link>
          </div>
        </div>

        {city.districts.length > 0 && (
          <div className="bg-secondary/30 rounded-3xl p-8 mb-16">
            <h2 className="text-xl font-bold mb-4">
              Доставляем кухни по районам {city.nameGenitive}
            </h2>
            <div className="flex flex-wrap gap-3">
              {city.districts.map((district) => (
                <span
                  key={district}
                  className="px-4 py-2 rounded-full bg-card text-sm font-medium shadow-sm"
                >
                  {district}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="text-center px-4 py-12 bg-primary/5 rounded-3xl mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {isTver ? "Согласуйте замер в Твери" : `Закажите кухню ${city.nameIn}`}
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Заполните короткую анкету для расчёта или позвоните, чтобы договориться о выезде.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#quiz"
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Получить предварительный расчёт
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneClean}`}
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl border font-medium hover:bg-accent transition-colors"
            >
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
