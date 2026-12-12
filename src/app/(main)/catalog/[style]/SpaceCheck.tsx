"use client";

import { useState } from "react";
import Link from "next/link";

const checks = {
  pryamye: {
    title: "Сколько места останется для готовки?",
    fields: ["Длина ряда", "Холодильник и пеналы", "Зона мойки", "Варочная зона"],
    hint: "Если холодильник стоит отдельно и пеналов нет, укажите для них 0. Выделите под мойку и варочную панель ширину целых тумб.",
    result: "Остаток длины ряда",
    note: "Это сумма свободных участков. На плане проверьте, можно ли собрать их в одну рабочую поверхность между мойкой и плитой. Учтите боковые панели, зазоры и требования к установке техники.",
    link: "/catalog/malenkie#sravnenie-planirovok",
    alternative: "Посмотреть, что изменится при повороте ряда",
  },
  "p-obraznye": {
    title: "Как изменится проход при открытой дверце?",
    fields: ["Ширина комнаты", "Глубина левого ряда", "Глубина правого ряда", "Выступ дверцы слева"],
    hint: "Измерьте глубину рядов от стены до самой выступающей детали. Для открытой дверцы укажите только выступ за край ряда. Чтобы увидеть проход с закрытой дверцей, поставьте 0.",
    result: "Свободная ширина прохода",
    note: "Отложите получившуюся ширину на полу малярной лентой. Проверьте, сможете ли вы обойти открытую дверцу и достать посуду из шкафа напротив. Размер дверцы уточните по схеме прибора.",
    link: "/catalog/uglovye#uglovoy-shkaf",
    alternative: "Сравнить с кухней вдоль двух стен",
  },
};

export default function SpaceCheck({ layout, width }: { layout: keyof typeof checks; width: number }) {
  const check = checks[layout];
  const [values, setValues] = useState([String(width), "60", "60", "60"]);
  const [total, first, second, third] = values.map(Number);
  const valid = total > 0 && values.every((value) => /^\d{1,4}$/.test(value));
  const free = total - first - second - third;
  const left = first + (layout === "pryamye" ? second : third);

  return (
    <section id="proverka-razmerov" className="mb-16 scroll-mt-28 rounded-2xl bg-accent p-5 md:p-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">{check.title}</h2>
      <p className="max-w-3xl mb-5">
        Начальные размеры условные. Введите свои значения в целых сантиметрах. {check.hint}
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {check.fields.map((label, index) => (
          <label key={label} className="flex flex-col justify-between gap-2 text-sm font-medium">
            {label}, см
            <input
              type="number"
              inputMode="numeric"
              min={index === 0 ? 1 : 0}
              max={9999}
              value={values[index]}
              onChange={(event) => {
                const next = [...values];
                next[index] = event.target.value;
                setValues(next);
              }}
              className="ym-disable-keys w-full min-w-0 rounded-xl px-4 py-3 text-base bg-card border border-primary/40 focus-visible:ring-2 focus-visible:ring-primary"
            />
          </label>
        ))}
      </div>
      <output className="ym-hide-content block mt-6 text-xl font-semibold" aria-live="polite">
        {!valid ? "Проверьте размеры. Укажите целые числа и положительный общий размер."
          : free < 0 ? `Не хватает ${-free} см. Уточните размеры или измените планировку.`
          : `${check.result} — ${free} см`}
      </output>
      {valid && free >= 0 && (
        <div aria-hidden="true" className="ym-hide-content mt-3 h-4 rounded-full overflow-hidden bg-primary/20 flex">
          <div style={{ width: `${left / total * 100}%` }} />
          <div className="bg-primary" style={{ width: `${free / total * 100}%` }} />
        </div>
      )}
      <p className="max-w-3xl mt-4">{check.note}</p>
      <Link href={check.link} className="inline-block mt-4 text-primary underline underline-offset-4 hover:no-underline">
        {check.alternative}
      </Link>
    </section>
  );
}
