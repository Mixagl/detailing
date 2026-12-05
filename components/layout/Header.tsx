import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link href="/" className="flex items-baseline gap-1.5">
          <span className="text-xl font-semibold tracking-tight text-ink">
            СВОИ
          </span>
          <span className="text-xl font-light tracking-tight text-ink-muted">
            Detailing
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {[
            { href: "#services", label: "Услуги" },
            { href: "#portfolio", label: "Работы" },
            { href: "#contacts", label: "Контакты" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href="tel:+79502971926"
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Позвонить
        </a>
      </div>
    </header>
  );
}
