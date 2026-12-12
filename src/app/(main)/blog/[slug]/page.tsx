import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_CONFIG,
  formatTitleWithBrand,
  generateFAQSchema,
} from "@/lib/seo";
import { blogPosts, getBlogMetadata } from "@/lib/data";
import BlogLeadForm from "@/components/BlogLeadForm";
import BlogAnalytics from "@/components/BlogAnalytics";
import BlogFaq from "@/components/BlogFaq";
import ArticleContent from "@/components/ArticleContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  const editorial = getBlogMetadata(post);
  const title = formatTitleWithBrand(post.seoTitle);

  return {
    title,
    description: post.seoDescription,
    alternates: {
      canonical: `${SITE_CONFIG.url}/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description: post.seoDescription,
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "article",
      publishedTime: post.date,
      modifiedTime: editorial.modifiedDate,
      images: [
        { url: `${SITE_CONFIG.url}${post.image}`, alt: post.imageAlt },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const metadata = getBlogMetadata(post);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: `${SITE_CONFIG.url}${post.image}`,
    datePublished: post.date,
    dateModified: metadata.modifiedDate,
    author: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      logo: { "@type": "ImageObject", url: `${SITE_CONFIG.url}/android-chrome-512x512.png` },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/blog/${post.slug}`,
    },
  };

  const otherPosts = metadata.relatedSlugs
    .map((relatedSlug) => blogPosts.find((item) => item.slug === relatedSlug))
    .filter((item): item is (typeof blogPosts)[number] => Boolean(item))
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-24">
      <JsonLd data={articleSchema} />
      {metadata.faq.length > 0 && <JsonLd data={generateFAQSchema(metadata.faq)} />}
      <BlogAnalytics slug={post.slug} title={post.title} />

      <div className="container-custom">
        <Breadcrumbs
          items={[
            { name: "Блог", url: `${SITE_CONFIG.url}/blog` },
            { name: post.title, url: `${SITE_CONFIG.url}/blog/${post.slug}` },
          ]}
          className="mb-8"
        />

        <article className="max-w-3xl mx-auto mb-16">
          <header className="mb-8">
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
              <time dateTime={post.date}>
                {new Date(`${post.date}T12:00:00+03:00`).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "Europe/Moscow",
                })}
              </time>
              <span>&middot;</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {post.title}
            </h1>
            <p className="text-lg leading-relaxed mb-4">{post.excerpt}</p>
            <p className="text-sm text-muted-foreground mb-3">
              Материал подготовлен редакцией{" "}
              <Link href="/about" className="text-primary hover:underline">{SITE_CONFIG.name}</Link>.
              {metadata.modifiedDate !== post.date && <> Обновлено:{" "}
                <time dateTime={metadata.modifiedDate}>
                  {new Date(`${metadata.modifiedDate}T12:00:00+03:00`).toLocaleDateString("ru-RU", {
                    day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Moscow",
                  })}
                </time>
              </>}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-primary mb-6">
              <a data-blog-action="consultation" href="#consultation" className="underline underline-offset-4">{metadata.cta.buttonLabel}</a>
              <Link data-blog-action="quiz" href="/#quiz" className="underline underline-offset-4">Расчёт по размерам</Link>
            </div>
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes="(max-width: 800px) 100vw, 768px"
                className="object-cover"
                preload
              />
            </div>
          </header>

          <ArticleContent content={post.content} />

          <BlogFaq items={metadata.faq} />

          <div id="consultation" className="scroll-mt-28">
            <BlogLeadForm slug={post.slug} title={post.title} placement="bottom" cta={metadata.cta} />
          </div>
        </article>

        {otherPosts.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Читайте также
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  data-blog-action="related"
                  href={`/blog/${p.slug}`}
                  className="group premium-card overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
