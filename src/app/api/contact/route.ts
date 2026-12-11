import { NextRequest, NextResponse } from "next/server";

type ContactNeed =
  | "modernization-assessment"
  | "cloud-migration"
  | "ai-adoption"
  | "training"
  | "other";

type ContactPayload = {
  name: string;
  workEmail: string;
  company: string;
  need: ContactNeed;
  message: string;
  website?: string;
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, { count: number; resetAt: number }>();
const VALID_NEEDS: ContactNeed[] = [
  "modernization-assessment",
  "cloud-migration",
  "ai-adoption",
  "training",
  "other",
];

const LIMITS = {
  name: 100,
  workEmail: 160,
  company: 120,
  message: 2000,
};

function getClientKey(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const current = requestLog.get(key);

  if (!current || now > current.resetAt) {
    requestLog.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  requestLog.set(key, { ...current, count: current.count + 1 });
  return false;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePayload(payload: ContactPayload) {
  const name = payload.name?.trim();
  const workEmail = payload.workEmail?.trim();
  const company = payload.company?.trim();
  const message = payload.message?.trim();

  if (!name || name.length > LIMITS.name) return "Invalid name.";
  if (!workEmail || workEmail.length > LIMITS.workEmail || !isValidEmail(workEmail)) {
    return "Invalid work email.";
  }
  if (!company || company.length > LIMITS.company) return "Invalid company.";
  if (!VALID_NEEDS.includes(payload.need)) return "Invalid request type.";
  if (!message || message.length > LIMITS.message) return "Invalid message.";
  return null;
}

function labelForNeed(need: ContactNeed) {
  switch (need) {
    case "modernization-assessment":
      return "Modernization assessment";
    case "cloud-migration":
      return "Cloud migration";
    case "ai-adoption":
      return "AI adoption";
    case "training":
      return "Training";
    default:
      return "Other";
  }
}

export async function POST(request: NextRequest) {
  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const validationError = validatePayload(payload);
  if (validationError) {
    return NextResponse.json({ ok: false, error: validationError }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "CloudBridge Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { ok: false, error: "Email service is not configured. Please try again later." },
      { status: 500 }
    );
  }

  const emailText = [
    "New contact request from CloudBridge website",
    "",
    `Name: ${payload.name.trim()}`,
    `Work email: ${payload.workEmail.trim()}`,
    `Company: ${payload.company.trim()}`,
    `Need: ${labelForNeed(payload.need)}`,
    "",
    "Message:",
    payload.message.trim(),
  ].join("\n");

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: `New website inquiry: ${labelForNeed(payload.need)}`,
      text: emailText,
    }),
  });

  if (!resendResponse.ok) {
    return NextResponse.json({ ok: false, error: "Unable to send your message right now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
