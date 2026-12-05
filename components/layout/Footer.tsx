import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-8 text-center text-sm text-white/50">
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-2 font-medium text-white/70">
          Свои Detailing — детейлинг-центр во Владивостоке
        </p>
        <p className="mb-4">
          г. Владивосток, ул. Харьковская, 2а ст5 · Пн-Сб 10:00–20:00
        </p>
        <div className="flex justify-center gap-6">
          <Link href="/privacy" className="transition hover:text-yellow-400">
            Политика конфиденциальности
          </Link>
          <a
            href="tel:+79502971926"
            className="transition hover:text-yellow-400"
          >
            +7 950 297-19-26
          </a>
        </div>
        <p className="mt-6 text-xs text-white/30">
          © {new Date().getFullYear()} Свои Detailing. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
