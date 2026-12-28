import { NextResponse } from "next/server";

const FORM_ENDPOINT =
  "https://c--35090d08-71c8-4bb1-86cf-86e94c6a308a-prod.lovable.cloud/functions/v1/form-submit/a8faefc1-5f90-4e0b-8ecf-9d470bf9f9e8";

const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);

  const field = (key: string, max: number) => {
    const value = body[key];
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const data = {
    name: field("name", 200),
    phone: field("phone", 50),
    email: field("email", 200),
    reason: field("reason", 100),
    message: field("message", 5000),
  };

  if (!data.name || !data.phone || !data.reason || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return fail("Please fill in all required fields.", 400);
  }

  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    console.error("[contact] TURNSTILE_SECRET_KEY is not configured.");
    return fail("Verification is unavailable.", 500);
  }

  const token = field("turnstileToken", 2048);
  if (!token) return fail("Verification required.", 400);

  try {
    const params = new URLSearchParams({ secret, response: token });
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (ip) params.set("remoteip", ip);

    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: params,
    });
    const result = (await verify.json()) as { success?: boolean };
    if (!result.success) return fail("Verification failed.", 403);

    const upstream = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, pageUrl: field("pageUrl", 500), submittedAt: new Date().toISOString() }),
    });
    const upstreamResult = (await upstream.json().catch(() => ({}))) as { success?: boolean | string };
    if (!upstream.ok || upstreamResult.success === false || upstreamResult.success === "false") {
      console.error(`[contact] Form endpoint responded with ${upstream.status}`);
      return fail("Unable to send your message.", 502);
    }
  } catch (err) {
    console.error("[contact] Submission failed:", err);
    return fail("Unable to send your message.", 502);
  }

  return NextResponse.json({ success: true });
}
