import Link from "next/link";
import { kitchenPlanningExamples } from "@/lib/kitchen-planning-examples";

// Одинаковый масштаб на всех трёх схемах. Подписаны только длины рядов.
function Dimension({ length, transform }: { length: number; transform: string }) {
  return (
    <g transform={transform}>
      <path d={`M0 6v-12M0 0h${length}m0 6v-12`} stroke="currentColor" />
      <text x={length / 2} y={-9} textAnchor="middle" fill="currentColor" fontSize="18">
        {(length / 100).toLocaleString("ru-RU")} м
      </text>
    </g>
  );
}

function Plan({ example }: { example: typeof kitchenPlanningExamples[number] }) {
  const { top, left, right } = example.runsCm;
  const depth = 60;
  const height = Math.max(depth, left, right);
  return (
    <svg
      role="img"
      aria-label={`Схема сверху — ${example.title}`}
      viewBox="0 0 400 320"
      className="w-full max-w-md mx-auto text-primary"
    >
      <g transform={`translate(${(400 - top) / 2} ${(350 - height) / 2})`}>
        <Dimension length={top} transform="translate(0 -14)" />
        {left > 0 && <Dimension length={left} transform={`translate(-14 ${left}) rotate(-90)`} />}
        {right > 0 && <Dimension length={right} transform={`translate(${top + 14} 0) rotate(90)`} />}
        <g fill="currentColor">
          <rect width={top} height={depth} />
          {left > 0 && <rect width={depth} height={left} />}
          {right > 0 && <rect x={top - depth} width={depth} height={right} />}
        </g>
      </g>
    </svg>
  );
}

export default function KitchenPlanningExamples() {
  return (
    <section id="planirovki" className="mb-16 scroll-mt-28" aria-labelledby="planning-examples-title">
      <div className="max-w-3xl mb-8">
        <h2 id="planning-examples-title" className="text-2xl md:text-3xl font-bold mb-4">
          Три примера планировки и комплектации
        </h2>
        <p className="text-muted-foreground">
          На схемах показаны условные размеры рядов мебели, вид сверху.
          Сравните, сколько стен занимает каждый вариант и где останется место для прохода.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {kitchenPlanningExamples.map((example) => (
          <article key={example.id} id={example.id} className="premium-card grid sm:grid-cols-[2fr_3fr] lg:flex lg:flex-col scroll-mt-28 target:ring-2 target:ring-primary">
            <div className="bg-accent flex items-center">
              <Plan example={example} />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-3">{example.title}</h3>
              <p className="text-sm text-muted-foreground mb-5">{example.task}</p>
              <dl className="space-y-4 text-sm mb-5">
                <div>
                  <dt className="font-semibold mb-1">Что проверить на плане</dt>
                  <dd className="text-muted-foreground">{example.check}</dd>
                </div>
                <div>
                  <dt className="font-semibold mb-1">Материалы</dt>
                  <dd className="text-muted-foreground">{example.materials}</dd>
                </div>
                <div>
                  <dt className="font-semibold mb-1">Хранение</dt>
                  <dd className="text-muted-foreground">{example.storage}</dd>
                </div>
              </dl>
              <div className="mt-auto space-y-3">
                <Link href={example.catalogHref} className="block text-sm text-primary underline underline-offset-4 hover:no-underline">
                  Подробнее о планировке<span className="sr-only"> — {example.title}</span>
                </Link>
                <Link href={`/price#${example.id}`} className="inline-flex items-center justify-center w-full px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                  Что влияет на стоимость<span className="sr-only"> — {example.title}</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
