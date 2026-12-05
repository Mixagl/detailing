const services = [
  {
    title: "Полировка кузова",
    description:
      "Восстанавливаем блеск лакокрасочного покрытия, убираем царапины и голограммы.",
  },
  {
    title: "Защитные покрытия",
    description:
      "Наносим керамику и жидкое стекло для долговременной защиты кузова.",
  },
  {
    title: "Бронирование кузова",
    description:
      "Оклеиваем прозрачной полиуретановой плёнкой для защиты от сколов и царапин.",
  },
  {
    title: "Антигравийная плёнка",
    description:
      "Защищаем уязвимые зоны: капот, пороги, бампер — от дорожного абразива.",
  },
  {
    title: "Антихром",
    description:
      "Меняем хромированные элементы на матовый или глянцевый чёрный.",
  },
  {
    title: "Стайлинг",
    description:
      "Изменяем внешний вид автомобиля: цветные плёнки, акценты, детали.",
  },
  {
    title: "Установка обвесов",
    description: "Монтируем нештатные аэродинамические элементы и накладки.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="w-full bg-surface-alt px-6 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-ink-muted">
          Услуги
        </p>

        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-6xl">
          Полный цикл ухода за автомобилем
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const isLast = index === services.length - 1;

            return (
              <div
                key={service.title}
                className={`group flex flex-col bg-surface-alt p-8 transition-colors hover:bg-surface md:p-10 ${
                  isLast ? "sm:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <span className="text-xs font-medium text-ink-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
