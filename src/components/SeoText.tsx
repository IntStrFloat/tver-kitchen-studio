import Link from "next/link";

const guides = [
  {
    title: "Проверить планировку",
    text: "Посмотрите, где останется место для готовки и как будут открываться дверцы.",
    links: [
      ["/catalog/pryamye#proverka-razmerov", "Рабочая зона прямой кухни"],
      ["/catalog/malenkie#sravnenie-planirovok", "Две схемы маленькой кухни"],
      ["/catalog/p-obraznye#proverka-razmerov", "Проход между рядами шкафов"],
    ],
  },
  {
    title: "Сравнить сметы",
    text: "На одной и той же длине кухни сумма меняется из-за ящиков, фасадов и вырезов в столешнице.",
    links: [
      ["/price#sravnenie", "Три примера комплектации"],
      ["/blog/skolko-stoit-kuhnya-na-zakaz-2026", "Что влияет на стоимость кухни"],
      ["/blog/materialy-dlya-kuhni-mdf-massiv-plastik", "Материалы для фасадов"],
    ],
  },
  {
    title: "Подготовиться к заказу",
    text: "До встречи с дизайнером соберите размеры и список техники. Перед подписанием проверьте сроки и состав работ.",
    links: [
      ["/blog/kak-vybrat-kuhnyu-na-zakaz-v-tveri", "Как выбрать кухню в Твери"],
      ["/blog/top-10-oshibok-pri-zakaze-kuhni", "10 ошибок при заказе"],
      ["/blog/sroki-izgotovleniya-kuhni-na-zakaz", "Сроки от договора до монтажа"],
    ],
  },
] as const;

export default function KitchenGuides() {
  return (
    <section className="bg-secondary/20 border-t border-border/50" aria-labelledby="guide-heading">
      <div className="container-custom py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8" id="guide-heading">Как выбрать кухню по своим размерам</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {guides.map(({ title, text, links }) => (
            <div key={title}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 mb-4 text-foreground/80 leading-relaxed">{text}</p>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-block py-2 text-primary underline underline-offset-4 hover:no-underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
