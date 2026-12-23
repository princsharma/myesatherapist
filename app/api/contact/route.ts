import { NextResponse } from "next/server";

/**
 * Contact page messages. Forwarded to the same Google Apps Script web app as the
 * exit popup (SHEET_WEBHOOK_URL), with source "contact-form", so the script can
 * email the team and save a row (docs/exit-popup-google-sheet.md).
 *
 * The visitor's address goes in `from`, not `email`: a script without the
 * contact-form branch would treat `email` as a popup signup and send them the kit.
 */
const line = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  if (body.hp) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const firstName = line(body.firstName, 100);
  const lastName = line(body.lastName, 100);
  const from = line(body.email, 200);
  const message = String(body.message ?? "").trim();
  if (!firstName || !lastName || !message || message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(from)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) {
    console.error("Contact form: SHEET_WEBHOOK_URL is not set, message not delivered");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  // Apps Script answers 200 even when it rejects a request, so read its reply.
  const reply = (await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.SHEET_WEBHOOK_SECRET ?? "",
      source: "contact-form",
      firstName,
      lastName,
      from,
      message,
      at: new Date().toISOString(),
    }),
    redirect: "follow",
    signal: AbortSignal.timeout(20000),
  })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null)) as { ok?: boolean; error?: string } | null;

  if (reply?.ok !== true) {
    console.error("Contact form: message not delivered:", reply?.error ?? "no valid reply from the script");
    return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
