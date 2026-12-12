import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import KitchenPlanningExamples from "@/components/KitchenPlanningExamples";
import { SITE_CONFIG, generateCollectionPageSchema } from "@/lib/seo";
import { projects } from "@/lib/data";
import { getPublishedPortfolioCases } from "@/lib/portfolio";
import { kitchenPlanningExamples } from "@/lib/kitchen-planning-examples";

const description = "Фото кухни из карточки «Мебельщик» и три схемы с размерами. Сравните прямую, угловую и П-образную кухни, выберите материалы и варианты хранения.";

export const metadata: Metadata = {
  title: "Фото и примеры кухонь на заказ в Твери | Kuhnitver",
  description,
  keywords:
    "кухни фото Тверь, идеи кухонь, стили кухонь, кухни лофт, кухни минимализм, кухни скандинавский, кухни премиум",
  alternates: {
    canonical: `${SITE_CONFIG.url}/portfolio`,
  },
  openGraph: {
    title: "Фото и примеры кухонь на заказ в Твери | Kuhnitver",
    description,
    url: `${SITE_CONFIG.url}/portfolio`,
    siteName: "Kuhnitver",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: SITE_CONFIG.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Фото кухни и дизайн-референсы Kuhnitver",
      },
    ],
  },
};

export default function PortfolioPage() {
  const completedProjects = getPublishedPortfolioCases();
  return (
    <div className="min-h-screen pt-24">
      <JsonLd
        data={generateCollectionPageSchema(
          "Фото и примеры кухонь",
          description,
          `${SITE_CONFIG.url}/portfolio`,
          [
            ...completedProjects.map((project) => ({ name: project.title, url: `${SITE_CONFIG.url}/portfolio/${project.slug}` })),
            ...kitchenPlanningExamples.map((example) => ({ name: `Проектный пример «${example.title}»`, url: `${SITE_CONFIG.url}/portfolio#${example.id}` })),
            ...projects.map((project) => ({ name: `Дизайн-референс: ${project.style}`, url: `${SITE_CONFIG.url}/catalog/${project.styleSlug}` })),
          ],
        )}
      />

      <div className="container-custom">
        <Breadcrumbs
          items={[{ name: "Фото и идеи кухонь", url: `${SITE_CONFIG.url}/portfolio` }]}
          className="mb-8"
        />

        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Фото и примеры кухонь
          </h1>
          <p className="text-lg text-muted-foreground">
            Посмотрите фото кухни из карточки «Мебельщик» в Твери. Для выбора своей кухни
            сравните три схемы с условными размерами и подборку интерьеров в разных стилях.
          </p>
          <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mt-4 text-primary">
            <a href="#planirovki" className="py-2 underline underline-offset-4 hover:no-underline">Сравнить планировки</a>
            <a href="#design-references-title" className="py-2 underline underline-offset-4 hover:no-underline">Посмотреть стили</a>
          </div>
        </div>

        <section className="mb-16" aria-labelledby="published-kitchen-title">
          <figure className="premium-card overflow-hidden grid md:grid-cols-2 max-w-5xl mx-auto">
            <Image
              src="/images/published/yandex-kitchen.jpg"
              alt="Кухня с тёмными рамочными фасадами и светлой рабочей поверхностью"
              width={646}
              height={807}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, 512px"
              className="w-full h-auto"
            />
            <figcaption className="p-6 md:p-8 self-center">
              <p className="text-sm font-medium text-primary mb-3">Опубликованное фото</p>
              <h2 id="published-kitchen-title" className="text-2xl font-bold mb-4">
                Тёмные фасады и светлая столешница
              </h2>
              <p className="text-muted-foreground mb-4">
                Светлая рабочая поверхность подчёркивает рисунок рамочных фасадов.
                Чтобы оценить контраст в своей кухне, приложите образец фасада к столешнице
                при дневном свете и при включённой подсветке.
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Снимок опубликован в товарной записи с пометкой
                «Источник: Представитель организации».
              </p>
              <a
                href={`${SITE_CONFIG.businessCard.url}prices/`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                Источник: карточка «Мебельщик» в Яндекс Картах
              </a>
              <Link href="/catalog/pryamye" className="block mt-6 text-primary font-medium hover:underline">
                Как спланировать кухню вдоль одной стены
              </Link>
            </figcaption>
          </figure>
        </section>

        {completedProjects.length > 0 && (
          <section className="mb-16" aria-label="Подтверждённые выполненные проекты">
            <h2 className="text-2xl font-bold mb-6">Выполненные кухни</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {completedProjects.map((project) => (
                <Link key={project.slug} href={`/portfolio/${project.slug}`} className="premium-card overflow-hidden">
                  <Image src={project.photos[0].src} alt={project.photos[0].alt} width={project.photos[0].width} height={project.photos[0].height} className="w-full aspect-[4/3] object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="p-6"><h3 className="font-semibold mb-2">{project.title}</h3><p className="text-sm text-muted-foreground">{project.city} · Материалы, состав стоимости и фактические сроки</p></div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <KitchenPlanningExamples />

        <section className="mb-16" aria-labelledby="design-references-title">
          <h2 id="design-references-title" className="text-2xl font-bold mb-4 scroll-mt-28">
            Идеи оформления кухни
          </h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            Изображения ниже показывают идеи оформления в разных стилях.
            Используем их как отправную точку при обсуждении вашей кухни.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                href={`/catalog/${project.styleSlug}`}
                className={`premium-card group ${
                  index === 0 || index === 5 ? "row-span-2" : ""
                }`}
              >
                <figure className="relative w-full h-full aspect-square">
                  <Image
                    src={project.image}
                    alt={`Идея оформления кухни — ${project.style}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  <figcaption className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                    <p className="text-card text-sm sm:text-base font-bold">
                      {project.style}
                    </p>
                    <p className="text-card/90 text-xs mt-1 line-clamp-2">
                      {project.caption}
                    </p>
                  </figcaption>
                </figure>
              </Link>
            ))}
          </div>
        </section>

        <div className="text-center py-12 bg-secondary/30 rounded-3xl mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Подберём решение для вашей кухни
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Оставьте заявку и получите расчёт стоимости вашей кухни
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
