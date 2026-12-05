"use client";

import { useState } from "react";

export default function Contacts() {
  const [form, setForm] = useState({ name: "", phone: "", website: "" });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Введите корректный номер телефона");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Не удалось отправить");
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm({ name: "", phone: "", website: "" });
    } catch {
      setError("Не удалось отправить. Позвоните нам напрямую.");
      setStatus("error");
    }
  }

  return (
    <section
      id="contacts"
      className="w-full bg-surface px-6 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-ink-muted">
          Контакты
        </p>

        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-6xl">
          Приезжайте или оставьте заявку
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
                Адрес
              </h3>
              <p className="mt-3 text-lg text-ink">
                г. Владивосток, ул. Харьковская, 2а ст5
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
                Режим работы
              </h3>
              <p className="mt-3 text-lg text-ink">Пн–Сб · 10:00–20:00</p>
            </div>

            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
                Телефон
              </h3>
              <a
                href="tel:+79502971926"
                className="mt-3 inline-block text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-accent"
              >
                +7 950 297-19-26
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                src="https://yandex.ru/map-widget/v1/?text=Владивосток%2C%20Харьковская%202а%20ст5&z=16"
                width="100%"
                height="320"
                className="block w-full"
                loading="lazy"
                title="Карта — Свои Detailing"
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-line bg-surface-alt p-8 md:p-10"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-ink">
              Оставить заявку
            </h3>
            <p className="text-sm text-ink-muted">
              Перезвоним в течение 15 минут и ответим на вопросы.
            </p>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
                Имя
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                placeholder="Как к вам обращаться"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
                Телефон
              </span>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                placeholder="+7 ___ ___-__-__"
              />
            </label>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
              aria-hidden="true"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 rounded-full bg-accent px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {status === "sending" ? "Отправляем..." : "Отправить"}
            </button>

            {status === "success" && (
              <p className="text-sm text-accent">
                Заявка отправлена. Мы скоро свяжемся.
              </p>
            )}
            {error && <p className="text-sm text-red-600">{error}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
