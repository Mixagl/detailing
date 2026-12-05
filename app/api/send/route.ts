import { NextResponse } from "next/server";

const rateLimit = new Map<string, number>();
const RATE_LIMIT_MS = 30_000;

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const now = Date.now();
  const last = rateLimit.get(ip);
  if (last && now - last < RATE_LIMIT_MS) {
    return NextResponse.json(
      { error: "Слишком часто. Подождите немного." },
      { status: 429 },
    );
  }

  const body = await req.json();
  const { name, phone, website } = body;

  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json({ error: "Укажите имя" }, { status: 400 });
  }

  if (!phone || typeof phone !== "string" || !isValidPhone(phone)) {
    return NextResponse.json(
      { error: "Некорректный телефон" },
      { status: 400 },
    );
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { error: "Не настроен Telegram" },
      { status: 500 },
    );
  }

  const text = `Новая заявка с сайта\nИмя: ${name.trim()}\nТелефон: ${phone.trim()}`;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Ошибка Telegram" }, { status: 500 });
  }

  rateLimit.set(ip, now);

  return NextResponse.json({ ok: true });
}
