import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-semibold tracking-tight text-ink">
                СВОИ
              </span>
              <span className="text-xl font-light tracking-tight text-ink-muted">
                Detailing
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              Профессиональный уход за автомобилем во Владивостоке. Полировка,
              защита кузова, стайлинг и установка обвесов.
            </p>
            <a
              href="tel:+79502971926"
              className="mt-8 inline-block text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-accent"
            >
              +7 950 297-19-26
            </a>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
              Навигация
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink">
              <li>
                <Link
                  href="#services"
                  className="transition-colors hover:text-accent"
                >
                  Услуги
                </Link>
              </li>
              <li>
                <Link
                  href="#portfolio"
                  className="transition-colors hover:text-accent"
                >
                  Работы
                </Link>
              </li>
              <li>
                <Link
                  href="#contacts"
                  className="transition-colors hover:text-accent"
                >
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
              Контакты
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
              <li>г. Владивосток,</li>
              <li>ул. Харьковская, 2а ст5</li>
              <li>Пн-Сб · 10:00–20:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-ink-muted md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Свои Detailing. Все права защищены.
          </p>
          <Link href="/privacy" className="transition-colors hover:text-ink">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
