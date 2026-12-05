export default function Intro() {
  return (
    <section className="w-full bg-black px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
          Возвращаем авто <br />
          <span className="text-yellow-400">вид с автосалона</span>
        </h1>
        <p className="mt-6 text-lg text-white/70">
          Профессиональный детейлинг во Владивостоке. Полировка, защита,
          стайлинг.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="tel:+79502971926"
            className="rounded-lg bg-yellow-400 px-8 py-4 text-center text-lg font-bold text-black transition hover:bg-yellow-300"
          >
            Позвонить
          </a>
          <a
            href="#services"
            className="rounded-lg border border-white/30 bg-white/5 px-8 py-4 text-center text-lg font-medium backdrop-blur-sm transition hover:bg-white/10"
          >
            Услуги
          </a>
        </div>
      </div>
    </section>
  );
}
