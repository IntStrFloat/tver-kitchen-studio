import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG, formatTitleWithBrand, generateKitchenServiceSchema } from "@/lib/seo";
import { COMMERCIAL_TERMS, kitchenStyles } from "@/lib/data";
import { kitchenPlanningExamples } from "@/lib/kitchen-planning-examples";
import { getPublishedPortfolioCases } from "@/lib/portfolio";
import LayoutComparison from "./LayoutComparison";
import SpaceCheck from "./SpaceCheck";

interface StyleGuidance {
  fits: string;
  limitations: string;
  choices: string;
  measurement?: string[];
  planningLink?: { href: string; label: string };
}

const styleGuidance: Record<string, StyleGuidance> = {
  loft: {
    fits: "Подходит тем, кому нравятся древесные фактуры, металл и открытые полки. В небольшом помещении можно оставить один выразительный акцент и выбрать спокойные фасады для остальных модулей.",
    limitations: "Проверьте, не падает ли тень от верхних шкафов на место для нарезки. Подсветку удобно оценить вечером, когда рабочая зона освещается только светильниками.",
    choices: "В расчёте уточняют материал и покрытие фасадов, способ обработки древесных поверхностей, долю открытых полок и наполнение шкафов.",
    planningLink: { href: "/catalog/pryamye#proverka-razmerov", label: "Проверить длину столешницы в один ряд" },
  },
  skandinavskiy: {
    fits: "Светлые фасады и древесные акценты помогают собрать спокойный интерьер квартиры или дома. Планировку можно адаптировать для небольшой кухни, уделив внимание хранению и рабочей поверхности.",
    limitations: "Поставьте рядом образцы фасада и столешницы. При вечернем свете белый может выглядеть теплее, а рисунок дерева заметнее.",
    choices: "На смету влияют покрытие фасадов, материал столешницы, количество выдвижных ящиков, внутренние разделители и встроенное освещение.",
    planningLink: { href: "/catalog/malenkie#sravnenie-planirovok", label: "Две схемы для маленькой кухни" },
  },
  minimalizm: {
    fits: "Подходит для интерьера со спокойными плоскостями, встроенной техникой и закрытым хранением. Фасады без выступающих ручек позволяют выдержать единый ритм рядов.",
    limitations: "Способ открывания нужно проверить на образце и согласовать с размещением техники. Для розеток, вентиляции и подсветки важно заранее оставить доступ, сохранив удобство обслуживания.",
    choices: "Уточняют профиль или механизм открывания, покрытие фасадов, встраивание техники, наполнение высоких шкафов и схему освещения.",
    planningLink: { href: "/catalog/pryamye", label: "Прямая кухня с одним рядом шкафов" },
  },
  premium: {
    fits: "Подходит для проекта, где важны индивидуальные материалы, сложная компоновка и детали исполнения. Начать стоит с задач хранения и рабочей зоны, затем подобрать отделку.",
    limitations: "Для тяжёлых и крупноформатных элементов заранее проверяют подъём и доступ в помещение. Рисунок материала, расположение стыков и требования к уходу согласуют по конкретному образцу.",
    choices: "Смета зависит от выбранных материалов, обработки кромок и стыков, размеров модулей, фурнитуры и отдельных монтажных работ.",
    planningLink: { href: "/catalog/p-obraznye", label: "П-образная кухня с двумя углами" },
  },
  klassika: {
    fits: "Фрезерованные фасады, карнизы и спокойные оттенки подходят для классического интерьера. Масштаб декоративных элементов можно выбрать с учётом высоты потолка и площади кухни.",
    limitations: "Уточните, как будут выглядеть крайние модули, примыкания и открывание дверей рядом с декором. Профиль фасада стоит посмотреть на образце и оценить удобство ухода.",
    choices: "В расчёте указывают материал и профиль фасадов, отделку декоративных деталей, ручки, столешницу и выбранные системы хранения.",
    planningLink: { href: "/catalog/p-obraznye#proverka-razmerov", label: "Проверить проход с учётом ручек" },
  },
  belaya: {
    fits: "Белые фасады сочетаются с разными планировками и стилями: от минимализма до классики. Тёплый или холодный оттенок выбирают вместе со столешницей, стенами и освещением.",
    limitations: "Одинаковое название цвета у разных материалов не гарантирует совпадение оттенков. Сравните образцы рядом и заранее выберите подходящий способ ухода за конкретным покрытием.",
    choices: "Стоимость определяется материалом и покрытием фасадов, формой ручек, столешницей и наполнением. Сам по себе белый цвет не задаёт цену гарнитура.",
    planningLink: { href: "/catalog/malenkie", label: "Варианты для небольшой квартиры" },
  },
  uglovye: {
    fits: "Стоит рассмотреть, если вдоль одной стены после установки техники почти не остаётся места для готовки, а у соседней стены есть свободный участок.",
    limitations: "На замере проверьте угол стен, выступы и подоконник. Убедитесь, что дверца посудомоечной машины не перекрывает соседние ящики и доступ к мойке.",
    choices: "Для сметы нужны размеры обеих сторон, тип углового модуля, столешница со стыком или без него, количество ящиков и выбранные механизмы хранения.",
    measurement: [
      "Длина каждой стены от общего угла до проёма или выступа.",
      "Расстояние от угла до труб, розеток и вентиляционного канала.",
      "Размеры мойки и монтажные схемы техники рядом с углом.",
    ],
  },
  pryamye: {
    fits: "Прямая кухня удобна для узкой комнаты и студии, где нужно сохранить место для обеденного стола. Если холодильник можно вынести в нишу, в ряду освободится место для дополнительных ящиков.",
    limitations: "У края ряда отведите место для открывания холодильника у стены. Проверьте, выдвигаются ли его внутренние ящики при доступном угле открытия дверцы.",
    choices: "Сравните холодильник в ряду и отдельно стоящий. Из-за разницы в длине столешницы меняются число нижних секций, количество фасадов и состав фурнитуры.",
    measurement: [
      "Длина стены и расстояния до дверного и оконного проёмов.",
      "Расположение воды, канализации, вентиляции и розеток.",
      "Точные модели техники и их монтажные схемы.",
      "Место обеденного стола и свободный проход перед рядом мебели.",
    ],
  },
  malenkie: {
    fits: "В студии или небольшой квартире один ряд помогает оставить место для стола. Если на стене не хватает места для техники и посуды, рассмотрите поворот вдоль второй стены.",
    limitations: "Проверьте кухню с открытыми ящиками, холодильником и духовкой, а также с отодвинутым стулом. Высокие шкафы не должны перекрывать доступ к вентиляции и коммуникациям. Участок у окна проектируют с учётом радиатора и движения створки.",
    choices: "Состав сметы зависит от числа модулей, высоты верхнего ряда, выдвижного наполнения и выбранной техники. Для ограниченного бюджета полезно сравнить нужные системы хранения и декоративные детали отдельно.",
    measurement: [
      "План всей комнаты с дверью, окном, радиатором и выступами.",
      "Список обязательной техники, включая приборы на столешнице.",
      "Перечень вещей, которым нужно место в ежедневном доступе.",
      "Расположение стола и зоны прохода, которые нужно сохранить.",
    ],
  },
  "p-obraznye": {
    fits: "Три ряда дают отдельные участки для подготовки продуктов, мытья посуды и готовки. В кухне-гостиной третий ряд можно сделать полуостровом и использовать его со стороны комнаты для завтраков.",
    limitations: "Если средний ряд идёт под окном, проверьте, не мешает ли смеситель открыть створку. Отдельно отметьте на плане глубину подоконника, радиатор и доступ к нему.",
    choices: "В первом углу можно оставить полку для редко используемой посуды, во втором предусмотреть корзины. Сравните сметы с одинаковым материалом столешницы и уточните, где окажутся два стыка.",
    planningLink: { href: "/catalog/uglovye#uglovoy-shkaf", label: "Сравнить варианты для каждого угла" },
    measurement: [
      "Размеры трёх участков и расстояние между противоположными стенами.",
      "Высота подоконника, размеры радиатора и траектория открывания окна.",
      "Размещение проёмов и коммуникаций на каждой стороне.",
      "Модели техники и место прохода при открытых дверцах и ящиках.",
    ],
  },
};

interface Props {
  params: Promise<{ style: string }>;
}

export async function generateStaticParams() {
  return kitchenStyles.map((style) => ({ style: style.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { style: slug } = await params;
  const style = kitchenStyles.find((s) => s.slug === slug);
  if (!style) return {};

  const title = formatTitleWithBrand(style.seoTitle);
  const image = {
    url: `${SITE_CONFIG.url}${style.image}`,
    alt: style.imageAlt,
    ...(style.imageDimensions ?? { width: 800, height: 800 }),
  };
  return {
    title,
    description: style.seoDescription,
    alternates: {
      canonical: `${SITE_CONFIG.url}/catalog/${style.slug}`,
    },
    openGraph: {
      type: "website",
      title,
      description: style.seoDescription,
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.name,
      url: `${SITE_CONFIG.url}/catalog/${style.slug}`,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: style.seoDescription, images: [image] },
  };
}

export default async function StylePage({ params }: Props) {
  const { style: slug } = await params;
  const style = kitchenStyles.find((s) => s.slug === slug);
  if (!style) notFound();

  const serviceSchema = generateKitchenServiceSchema(
    `${style.heading ?? `Кухня «${style.name}»`} на заказ в Твери`,
    style.seoDescription,
    `${SITE_CONFIG.url}${style.image}`,
    `${SITE_CONFIG.url}/catalog/${style.slug}`,
  );
  const guidance = styleGuidance[style.slug];
  const example = kitchenPlanningExamples.find((item) => item.catalogHref === `/catalog/${style.slug}`);
  const completedProjects = getPublishedPortfolioCases().filter((project) => project.styleSlug === style.slug);

  return (
    <div className="min-h-screen pt-24">
      <JsonLd data={serviceSchema} />

      <div className="container-custom">
        <Breadcrumbs
          items={[
            { name: "Каталог кухонь", url: `${SITE_CONFIG.url}/catalog` },
            {
              name: style.name,
              url: `${SITE_CONFIG.url}/catalog/${style.slug}`,
            },
          ]}
          className="mb-8"
        />

        <div className="grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-x-12 gap-y-8 mb-16">
          <div className="lg:col-start-2 lg:row-start-1">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
              {style.heading ?? `Кухни в стиле ${style.name}`}
              <span className="text-primary"> на заказ в Твери</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{style.fullDescription}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-3 mt-5 text-primary">
              {style.slug === "malenkie" && (
                <a href="#sravnenie-planirovok" className="underline underline-offset-4 hover:no-underline">
                  Сравнить две схемы одной комнаты
                </a>
              )}
              {style.slug === "uglovye" && (
                <a href="#uglovoy-shkaf" className="underline underline-offset-4 hover:no-underline">
                  Выбрать угловой шкаф
                </a>
              )}
              {(style.slug === "pryamye" || style.slug === "p-obraznye") && (
                <a href="#proverka-razmerov" className="underline underline-offset-4 hover:no-underline">
                  {style.slug === "pryamye" ? "Рассчитать рабочую зону" : "Рассчитать ширину прохода"}
                </a>
              )}
              {example ? (
                <Link href={`/price#${example.id}`} className="underline underline-offset-4 hover:no-underline">
                  Пример комплектации — {example.title}
                </Link>
              ) : (
                <Link href="/price#sravnenie" className="underline underline-offset-4 hover:no-underline">
                  Что влияет на стоимость кухни
                </Link>
              )}
            </div>
          </div>
          <figure className="rounded-2xl overflow-hidden lg:col-start-1 lg:row-start-1 lg:row-span-2 self-start">
            <Image
              src={style.image}
              alt={style.imageAlt}
              width={style.imageDimensions?.width ?? 800}
              height={style.imageDimensions?.height ?? 800}
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) 50vw, 100vw"
              className="w-full h-auto object-cover"
              priority
            />
            <figcaption className="text-sm text-muted-foreground px-4 py-3 bg-secondary/30">
              {style.imageSource ? (
                <>Фото кухонной мебели из опубликованного источника — <a href={style.imageSource.url} className="text-primary underline underline-offset-4">{style.imageSource.name}</a>. Компоновку и материалы подбирают для конкретного помещения.</>
              ) : style.slug === "uglovye" ? (
                "Вариант «Изумруд» с островом. Чтобы понять, поместится ли остров, отметьте на плане проходы и место для открытых дверец."
              ) : (
                "Дизайн-референс для выбора оформления. Компоновку и материалы подбирают для конкретного помещения."
              )}
            </figcaption>
          </figure>

          <div className="lg:col-start-2 lg:row-start-2">
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Материалы</h2>
              <ul className="space-y-3">
                {style.materials.map((material, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span>{material}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Особенности решения</h2>
              <ul className="space-y-3">
                {style.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-accent-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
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
            <p className="text-sm text-muted-foreground mt-4">
              Или найдите нас в Max по номеру{" "}
              <a
                href={`tel:${SITE_CONFIG.maxPhoneClean}`}
                className="text-primary font-medium hover:underline"
              >
                {SITE_CONFIG.maxPhone.replace(/-/g, " ")}
              </a>
            </p>
          </div>
        </div>

        {style.slug === "malenkie" && <LayoutComparison />}

        {example && (style.slug === "pryamye" || style.slug === "p-obraznye") && (
          <SpaceCheck key={style.slug} layout={style.slug} width={example.runsCm.top} />
        )}

        {style.slug === "uglovye" && (
          <section id="uglovoy-shkaf" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Что поставить в угловой шкаф</h2>
            <p className="text-muted-foreground max-w-3xl mb-6">
              Для начала решите, что будете доставать из угла. Если над шкафом стоит мойка,
              отметьте на плане сифон и трубы. Оставьте свободный доступ к кранам.
            </p>
            <dl className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-secondary/40 p-6">
                <dt className="font-semibold text-xl mb-2">Стационарная полка</dt>
                <dd className="text-muted-foreground">
                  В глубину можно убрать формы для выпечки и посуду, которую достают редко.
                  Проверьте, проходит ли самая широкая кастрюля через дверцу и легко ли
                  достать её, когда ближняя часть полки занята.
                </dd>
              </div>
              <div className="rounded-2xl bg-secondary/40 p-6">
                <dt className="font-semibold text-xl mb-2">Выдвижные корзины</dt>
                <dd className="text-muted-foreground">
                  Корзины выводят содержимое шкафа к проходу. Сверьте их размеры и допустимую
                  нагрузку с вашей посудой. Уточните, в какую сторону выходит механизм
                  и не задевает ли он ручки соседних фасадов.
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-muted-foreground max-w-3xl">
              Для маленькой квартиры{" "}
              <Link href="/catalog/malenkie#sravnenie-planirovok" className="text-primary underline underline-offset-4">
                сравните две планировки
              </Link>{" "}
              и проверьте, сколько места рядом со столом займёт открытый шкаф.
            </p>
          </section>
        )}

        {guidance && (
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { title: "Кому подходит", text: guidance.fits, link: guidance.planningLink },
              { title: "Что проверить до заказа", text: guidance.limitations },
              { title: "От чего зависит комплектация", text: guidance.choices },
            ].map((item) => (
              <section key={item.title} className="premium-card p-6">
                <h2 className="text-xl font-semibold mb-3">{item.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                {item.link && (
                  <Link href={item.link.href} className="inline-block mt-4 text-primary underline underline-offset-4 hover:no-underline">
                    {item.link.label}
                  </Link>
                )}
              </section>
            ))}
          </div>
        )}

        {guidance?.measurement && (
          <section className="mb-16 max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">Что подготовить к замеру</h2>
            <ul className="list-disc pl-5 space-y-3 text-muted-foreground">
              {guidance.measurement.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="text-muted-foreground mt-5">Предварительный план помогает обсудить задачу. Для изготовления размеры и геометрию помещения проверяют на замере.</p>
            <Link href="/blog/zamer-kuhni-v-tveri-chto-podgotovit" className="inline-block mt-4 text-primary hover:underline">Подробный список подготовки к замеру</Link>
          </section>
        )}

        <section className="mb-16 max-w-3xl">
          <h2 className="text-2xl font-bold mb-4">Как получить расчёт этой кухни</h2>
          <p className="text-muted-foreground mb-4">{COMMERCIAL_TERMS.pricingText}</p>
          <p className="text-muted-foreground mb-4">{COMMERCIAL_TERMS.measurementText}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/price#smeta" className="text-primary hover:underline">Что входит в смету</Link>
            {example ? (
              <Link href={`/portfolio#${example.id}`} className="text-primary hover:underline">Схема и материалы</Link>
            ) : (
              <Link href="/portfolio" className="text-primary hover:underline">Примеры планировок и отделки</Link>
            )}
            <Link href="/dostavka" className="text-primary hover:underline">Доставка и монтаж</Link>
            {style.group === "layout" ? (
              <Link href="/blog/uglovaya-vs-pryamaya-kuhnya" className="text-primary hover:underline">Угловая или прямая кухня</Link>
            ) : style.slug === "premium" ? (
              <Link href="/blog/kvarc-vs-mramor-stoleshnica-dlya-kuhni" className="text-primary hover:underline">Кварц или мрамор для столешницы</Link>
            ) : (
              <Link href="/blog/materialy-dlya-kuhni-mdf-massiv-plastik" className="text-primary hover:underline">Как выбрать материал фасадов</Link>
            )}
          </div>
        </section>

        {completedProjects.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-4">Выполненные проекты в этом стиле</h2>
            <ul className="space-y-3">
              {completedProjects.map((project) => <li key={project.slug}><Link href={`/portfolio/${project.slug}`} className="text-primary hover:underline">{project.title} — {project.city}</Link></li>)}
            </ul>
          </section>
        )}

        <div className="py-12 bg-secondary/30 rounded-3xl text-center mb-16 px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Изготовление и доставка кухни по вашим размерам
          </h2>
          <p className="text-muted-foreground mb-2">
            {COMMERCIAL_TERMS.productionText}
          </p>
          <p className="text-muted-foreground mb-6">
            {COMMERCIAL_TERMS.deliveryText}
          </p>
          <a
            href={`tel:${SITE_CONFIG.phoneClean}`}
            className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:underline"
          >
            {SITE_CONFIG.phone}
          </a>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Другие варианты кухонь
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {kitchenStyles
              .filter((s) => s.slug !== style.slug)
              .map((s) => (
                <Link
                  key={s.id}
                  href={`/catalog/${s.slug}`}
                  className="group premium-card overflow-hidden"
                >
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      width={300}
                      height={300}
                      sizes="(min-width: 1280px) 230px, (min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 text-center">
                    <span className="font-medium text-sm">{s.heading ?? s.name}</span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
