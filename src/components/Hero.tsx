"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/seo";
import { COMMERCIAL_TERMS } from "@/lib/data";

const phoneDisplay = SITE_CONFIG.phone.replace(/-/g, " ");

const Hero = () => {
  const scrollToQuiz = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("quiz");
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
    history.replaceState(history.state, "", "#quiz");
  };

  return (
    <section
      className="relative min-h-[600px] md:min-h-[680px] lg:min-h-screen flex items-center pt-24 pb-[54vw] sm:pb-60 md:pt-28 lg:pt-20 lg:pb-0"
      aria-label="Главный баннер"
    >
      {/* Background Image with fixed dimensions to prevent CLS */}
      <div className="absolute inset-x-0 bottom-0 h-[54vw] sm:h-60 lg:inset-0 lg:h-auto z-0">
        <Image
          src="/images/hero-kitchen.jpg"
          alt="Светлая кухня с зелёным пеналом, мойкой у окна и столешницей с мраморным рисунком"
          className="w-full h-full object-cover object-center"
          width={1920}
          height={1080}
          preload
          fetchPriority="high"
          sizes="100vw"
        />
        {/* Моб.: вертикальный градиент — текст читается сверху на светлом, фото
            раскрывается ниже. Десктоп (lg): прежний градиент слева направо. */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-transparent lg:bg-gradient-to-r lg:from-background/95 lg:via-background/70" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hidden md:inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Собственное производство в Твери
            </span>
          </motion.div>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[clamp(1.7rem,8.8vw,2.25rem)] md:text-5xl lg:text-6xl font-bold leading-tight mb-4 md:mb-6"
          >
            Кухни на заказ в Твери
            <span className="text-primary"> от производителя</span>
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-xl text-foreground/80 mb-6 md:mb-8 max-w-xl"
          >
            Подберём планировку и материалы, составим смету. Изготовление — от {COMMERCIAL_TERMS.minProductionWorkingDays} рабочих дней после подписания договора и утверждения проекта.
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              size="lg"
              className="group w-full sm:w-auto whitespace-normal text-center"
            >
              <a href="#quiz" onClick={scrollToQuiz}>
                Запросить расчёт
                <ArrowRight className="ml-2 w-5 h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group w-full sm:w-auto"
            >
              <Link href="/catalog">
                <Play className="mr-2 w-5 h-5" aria-hidden="true" />
                Смотреть каталог
              </Link>
            </Button>
          </motion.div>

          <motion.p
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 hidden sm:flex items-center gap-2 text-base text-muted-foreground"
          >
            <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
            или позвоните:{" "}
            <a
              href={`tel:${SITE_CONFIG.phoneClean}`}
              className="font-semibold text-primary hover:underline"
            >
              {phoneDisplay}
            </a>
          </motion.p>

          {/* Trust badges */}
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-7 mb-4 lg:mb-0 md:mt-12 grid grid-cols-3 gap-3 md:gap-4 max-w-md"
            role="group"
            aria-label="Ключевые преимущества"
          >
            {[
              { value: "Проект", label: "по вашим размерам", href: "/about" },
              { value: `от ${COMMERCIAL_TERMS.minProductionWorkingDays}`, label: "рабочих дней", href: "/blog/sroki-izgotovleniya-kuhni-na-zakaz" },
              { value: `${COMMERCIAL_TERMS.warrantyYears} год`, label: "гарантии по договору", href: "/faq" },
            ].map((stat, index) => (
              <Link
                key={index}
                href={stat.href}
                className="text-center rounded-lg p-2 -m-2 hover:bg-primary/5 transition-colors"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm leading-snug text-foreground/85">
                  {stat.label}
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
