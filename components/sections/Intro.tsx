export default function Intro() {
  return (
    <section className="w-full bg-surface px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-ink-muted">
          Детейлинг-центр · Владивосток
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight text-ink md:text-7xl lg:text-8xl">
          Возвращаем автомобилю
          <br />
          <span className="text-accent">вид с автосалона</span>
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:items-end">
          <p className="max-w-md text-base leading-relaxed text-ink-muted md:text-lg">
            Полировка, защитные покрытия, бронирование кузова и стайлинг.
            Работаем с материалами премиум-класса и даём гарантию на каждый
            этап.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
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
      </div>
    </section>
  );
}
