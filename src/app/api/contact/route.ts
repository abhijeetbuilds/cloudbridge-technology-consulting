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
const MAX_RATE_LIMIT_ENTRIES = 5000;
const MAX_BODY_BYTES = 16 * 1024;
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
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp && firstIp.length <= 64) {
      return firstIp;
    }
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && realIp.length <= 64) {
    return realIp;
  }
  return "unknown";
}

function pruneExpiredEntries(now: number) {
  for (const [entryKey, entry] of requestLog.entries()) {
    if (now > entry.resetAt) {
      requestLog.delete(entryKey);
    }
  }
}

function isRateLimited(key: string) {
  const now = Date.now();
  if (requestLog.size >= 1000) {
    pruneExpiredEntries(now);
  }

  const current = requestLog.get(key);
  if (!current || now > current.resetAt) {
    if (requestLog.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestKey = requestLog.keys().next().value;
      if (oldestKey) {
        requestLog.delete(oldestKey);
      }
    }
    requestLog.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  requestLog.set(key, { ...current, count: current.count + 1 });
  return false;
}

function hasControlChars(value: string) {
  return /[\u0000-\u001F\u007F]/.test(value);
}

function sanitizeMessage(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function parseAndValidatePayload(raw: unknown):
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = raw as Record<string, unknown>;
  const { name, workEmail, company, need, message, website } = record;

  if (
    typeof name !== "string" ||
    typeof workEmail !== "string" ||
    typeof company !== "string" ||
    typeof need !== "string" ||
    typeof message !== "string" ||
    (website !== undefined && typeof website !== "string")
  ) {
    return { ok: false, error: "Invalid field types." };
  }

  if (website && website.trim().length > 0) {
    return {
      ok: true,
      data: {
        name: "",
        workEmail: "",
        company: "",
        need: "other",
        message: "",
        website,
      },
    };
  }

  const cleanName = name.trim();
  const cleanEmail = workEmail.trim();
  const cleanCompany = company.trim();
  const cleanMessage = sanitizeMessage(message).trim();

  if (!cleanName || cleanName.length > LIMITS.name || hasControlChars(cleanName)) {
    return { ok: false, error: "Invalid name." };
  }

  if (
    !cleanEmail ||
    cleanEmail.length > LIMITS.workEmail ||
    hasControlChars(cleanEmail) ||
    !isValidEmail(cleanEmail)
  ) {
    return { ok: false, error: "Invalid work email." };
  }

  if (
    !cleanCompany ||
    cleanCompany.length > LIMITS.company ||
    hasControlChars(cleanCompany)
  ) {
    return { ok: false, error: "Invalid company." };
  }

  if (!VALID_NEEDS.includes(need as ContactNeed)) {
    return { ok: false, error: "Invalid request type." };
  }

  if (!cleanMessage || cleanMessage.length > LIMITS.message) {
    return { ok: false, error: "Invalid message." };
  }

  return {
    ok: true,
    data: {
      name: cleanName,
      workEmail: cleanEmail,
      company: cleanCompany,
      need: need as ContactNeed,
      message: cleanMessage,
      website: "",
    },
  };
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
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415 }
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Request body too large." },
        { status: 413 }
      );
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request body too large." },
      { status: 413 }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const validation = parseAndValidatePayload(parsedJson);
  if (!validation.ok) {
    return NextResponse.json({ ok: false, error: validation.error }, { status: 400 });
  }

  const payload = validation.data;
  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "CloudBridge Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { ok: false, error: "Email service is not configured. Please try again later." },
      { status: 503 }
    );
  }

  const emailText = [
    "New contact request from CloudBridge website",
    "",
    `Name: ${payload.name}`,
    `Work email: ${payload.workEmail}`,
    `Company: ${payload.company}`,
    `Need: ${labelForNeed(payload.need)}`,
    "",
    "Message:",
    payload.message,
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
      replyTo: payload.workEmail,
      subject: `New website inquiry: ${labelForNeed(payload.need)}`,
      text: emailText,
    }),
  });

  if (!resendResponse.ok) {
    return NextResponse.json(
      { ok: false, error: "Unable to send your message right now." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
