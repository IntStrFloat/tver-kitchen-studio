import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_CONFIG,
  generateWebPageSchema,
  generateFAQSchema,
} from "@/lib/seo";
import { extendedFaqData } from "@/lib/data";
import FaqAccordion from "./FaqAccordion";

const title = "Вопросы о заказе кухни в Твери | Kuhnitver";
const description = "Когда начинается изготовление, как оплачивается замер и что входит в монтаж? Ответы о расчёте стоимости кухни, выборе материалов и гарантии.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "кухни вопросы ответы, FAQ кухни Тверь, сколько стоит кухня на заказ, сроки изготовления кухни, материалы кухни, гарантия на кухню, замер кухни Тверь",
  alternates: {
    canonical: `${SITE_CONFIG.url}/faq`,
  },
  openGraph: {
    title,
    description,
    url: `${SITE_CONFIG.url}/faq`,
    siteName: "Kuhnitver",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: SITE_CONFIG.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Кухни на заказ в Твери — вопросы и ответы",
      },
    ],
  },
};

export default function FaqPage() {
  return (
    <div className="min-h-screen pt-24">
      <JsonLd
        data={generateWebPageSchema(
          title,
          description,
          `${SITE_CONFIG.url}/faq`,
        )}
      />
      <JsonLd data={generateFAQSchema(extendedFaqData)} />

      <div className="container-custom">
        <Breadcrumbs
          items={[{ name: "Вопросы и ответы", url: `${SITE_CONFIG.url}/faq` }]}
          className="mb-8"
        />

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Вопросы и ответы
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Собрали ответы на самые популярные вопросы о заказе кухонь в Твери и
            Тверской области
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-16">
          <FaqAccordion items={extendedFaqData} />
        </div>

        <div className="text-center py-12 bg-secondary/30 rounded-3xl mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Не нашли ответ на свой вопрос?
          </h2>
          <p className="text-muted-foreground mb-6">
            Свяжитесь с нами — мы с радостью ответим на все ваши вопросы
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${SITE_CONFIG.phoneClean}`}
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              {SITE_CONFIG.phone}
            </a>
            <a
              href={`tel:${SITE_CONFIG.maxPhoneClean}`}
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl border font-medium hover:bg-accent transition-colors"
            >
              Max: {SITE_CONFIG.maxPhone.replace(/-/g, " ")}
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Добавьте номер Max в контакты и найдите нас в приложении
          </p>
        </div>
      </div>
    </div>
  );
}
