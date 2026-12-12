import Link from "next/link";

function RoomPlan({ corner }: { corner: boolean }) {
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={corner
        ? "Второй ряд шкафов справа. Открытый ящик сокращает проход между кухней и столом."
        : "Один ряд шкафов. Дверца духовки открывается в сторону стола, справа остаётся проход."}
      className="w-full max-w-sm mx-auto text-primary"
    >
      <path d="M12 190V10H308V190H80" className="fill-card stroke-foreground/60" strokeWidth="3" />
      <g className="fill-primary/10 stroke-current" strokeWidth="1.5">
        <path className="fill-primary" d={corner ? "M14 12H306V160H248V64H14Z" : "M14 12H306V64H14Z"} />
        <path d="M90 12V64M162 12V64M248 12V64" fill="none" className="stroke-primary-foreground/60" />
        <rect x="85" y="136" width="88" height="44" rx="10" className="fill-secondary" />
        <path d="M90 64V116H162V64" strokeDasharray="5 4" />
        {corner && (
          <>
            <path d="M248 105H306" className="stroke-primary-foreground/60" />
            <path d="M248 105H194V160H248" strokeDasharray="5 4" />
          </>
        )}
      </g>
      <g textAnchor="middle" fontSize="14" fontWeight="500" className="fill-primary-foreground">
        <text x="52" y="43">Мойка</text>
        <text x="126" y="43">Духовка</text>
        <text x="129" y="163" className="fill-foreground">Стол</text>
        {corner && <text x="277" y="137">Ящик</text>}
      </g>
    </svg>
  );
}

export default function LayoutComparison() {
  return (
    <section id="sravnenie-planirovok" className="mb-16 scroll-mt-24">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Одна комната, две планировки</h2>
      <p className="max-w-3xl text-muted-foreground mb-6">
        На обеих схемах стол, мойка и духовка остаются на своих местах.
        Пунктир показывает, сколько места занимают открытая дверца и выдвинутый ящик.
        Размеры условные.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          {
            slug: "pryamye",
            title: "Прямая кухня",
            detail: "Правая стена свободна. Если у духовки мало места, стол можно сдвинуть вправо. Проверьте, останется ли место для стула и прохода.",
          },
          {
            slug: "uglovye",
            title: "Угловая кухня",
            detail: "Справа появляется дополнительная столешница. Выдвинутый ящик приближается к столу. Проверьте, сможете ли вы достать посуду, когда за столом кто-то сидит.",
          },
        ].map((plan) => (
          <figure key={plan.slug} className="rounded-2xl bg-card shadow-card overflow-hidden">
            <div className="bg-accent p-4"><RoomPlan corner={plan.slug === "uglovye"} /></div>
            <figcaption className="p-5 md:p-6">
              <h3 className="font-semibold text-xl mb-2">
                <Link href={`/catalog/${plan.slug}`} className="text-primary underline underline-offset-4 hover:no-underline">
                  {plan.title}
                </Link>
              </h3>
              <p className="text-muted-foreground">{plan.detail}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="max-w-3xl mt-5 text-muted-foreground">
        Для кухни в хрущёвке с нишей под окном добавьте на план глубину ниши,
        выступ подоконника и радиатор. Если у окна стоит стол, повторите проверку
        с отодвинутым стулом.
      </p>
    </section>
  );
}
