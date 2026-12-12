"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { GOALS, trackGoal, trackWebVital, trackNavigation } from "@/lib/analytics";

/**
 * Глобальный делегированный слушатель: ловит клики по любым ссылкам tel:
 * на сайте и отправляет цель «call» в Яндекс.Метрику. Так не нужно вешать
 * обработчик на каждую кнопку звонка по отдельности.
 */
const AnalyticsListener = () => {
  useReportWebVitals(trackWebVital);
  const pathname = usePathname();
  const previous = useRef(pathname);
  useEffect(() => {
    // Первую страницу отправляет init. Изменения якоря и query не считаем переходом.
    if (pathname !== previous.current) {
      trackNavigation(pathname, previous.current);
      previous.current = pathname;
    }
  }, [pathname]);
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("a");
      if (link?.protocol === "tel:") trackGoal(GOALS.call);
      if (window.location.pathname === "/price" && link?.getAttribute("href") === "/#quiz") {
        trackGoal(GOALS.priceQuoteClick);
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () =>
      document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
};

export default AnalyticsListener;
