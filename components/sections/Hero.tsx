"use client";

import dynamic from "next/dynamic";
import { ReactCompareSliderImage } from "react-compare-slider";

const ReactCompareSlider = dynamic(
  () => import("react-compare-slider").then((mod) => mod.ReactCompareSlider),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-4/3 w-full rounded-2xl bg-surface-alt" />
    ),
  },
);

export default function Hero() {
  return (
    <section className="w-full bg-surface px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-ink-muted">
            Детейлинг-центр · Владивосток
          </p>

          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl lg:text-7xl">
            Возвращаем автомобилю
            <br />
            <span className="text-accent">вид с автосалона</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted md:text-lg">
            Полировка, защитные покрытия, бронирование кузова и стайлинг.
            Работаем с материалами премиум-класса и даём гарантию на каждый
            этап.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+79502971926"
              className="rounded-full bg-accent px-8 py-4 text-center text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Позвонить
            </a>
            <a
              href="#services"
              className="rounded-full border border-line px-8 py-4 text-center text-sm font-medium text-ink transition-colors hover:border-ink/30"
            >
              Смотреть услуги
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line">
          <ReactCompareSlider
            itemOne={
              <ReactCompareSliderImage
                src="/before.jpg"
                alt="До детейлинга"
                style={{ objectFit: "cover" }}
              />
            }
            itemTwo={
              <ReactCompareSliderImage
                src="/after.jpg"
                alt="После детейлинга"
                style={{ objectFit: "cover" }}
              />
            }
            defaultPosition={50}
            className="aspect-4/3 w-full **:data-rcs-handle:bg-transparent **:data-rcs-handle-line:bg-ink/40"
          />
        </div>
      </div>
    </section>
  );
}
