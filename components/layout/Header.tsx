import Link from "next/link";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-6 md:p-8">
      <Link
        href="/"
        className="text-2xl font-bold tracking-tighter md:text-3xl"
      >
        СВОИ <span className="text-yellow-400">Detailing</span>
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        <Link
          href="#services"
          className="text-sm font-medium text-white/80 transition hover:text-yellow-400"
        >
          Услуги
        </Link>
        <Link
          href="#portfolio"
          className="text-sm font-medium text-white/80 transition hover:text-yellow-400"
        >
          Работы
        </Link>
        <Link
          href="#contacts"
          className="text-sm font-medium text-white/80 transition hover:text-yellow-400"
        >
          Контакты
        </Link>
      </nav>

      <a
        href="tel:+79502971926"
        className="rounded-full bg-yellow-400 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-yellow-300 md:text-base"
      >
        Позвонить
      </a>
    </header>
  );
}
