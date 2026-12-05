const advantages = [
  {
    title: "Гарантия на работы",
    description: "Отвечаем за результат и даём гарантию на все виды услуг.",
  },
  {
    title: "Материалы премиум-класса",
    description: "Работаем только с проверенными брендами плёнок и покрытий.",
  },
  {
    title: "Опытные мастера",
    description: "Каждый автомобиль ведёт специалист с профильным опытом.",
  },
  {
    title: "Прозрачные сроки",
    description: "Согласовываем объём работ и время до начала — без сюрпризов.",
  },
];

export default function Advantages() {
  return (
    <section className="w-full border-y border-line bg-surface-alt px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => (
            <div key={item.title}>
              <h3 className="text-base font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
