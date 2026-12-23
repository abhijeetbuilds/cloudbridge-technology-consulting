import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { after, before, describe, test } from "node:test";

const ROOT = process.cwd();
const siteContent = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data", "site-content.json"), "utf8")
);

const SERVICE_IDS = siteContent.services.map((service) => service.id);
const SECTOR_IDS = siteContent.sectors.map((sector) => sector.id);

let baseUrl = process.env.TEST_BASE_URL || "";
let serverProcess = null;

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.status >= 200 && response.status < 500) {
        return;
      }
    } catch {
      // Server still booting
    }
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

describe("CloudBridge static content & security invariants", () => {
  test("hero component uses the approved bridge video background and copy", () => {
    const heroSource = fs.readFileSync(
      path.join(ROOT, "src", "components", "sections", "LandingHero.tsx"),
      "utf8"
    );
    assert.match(heroSource, /\/hero\/bridge-hero\.mp4/);
    assert.match(heroSource, /siteContent\.hero\.headline/);
    assert.match(heroSource, /siteContent\.hero\.primaryCta/);
    assert.equal(siteContent.hero.headline, "Modernize what already works.");
    assert.equal(siteContent.hero.primaryCta, "Book a free consultation");
  });

  test("site content defines all 9 services and 3 sectors", () => {
    assert.equal(SERVICE_IDS.length, 9);
    assert.equal(SECTOR_IDS.length, 3);
  });

  test("security headers are configured in next.config.ts", () => {
    const nextConfig = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
    assert.match(nextConfig, /Content-Security-Policy/);
    assert.match(nextConfig, /X-Frame-Options/);
    assert.match(nextConfig, /X-Content-Type-Options/);
    assert.match(nextConfig, /Referrer-Policy/);
    assert.match(nextConfig, /Permissions-Policy/);
  });
});

describe("CloudBridge live routes, content policy & security suite", () => {
  before(async () => {
    if (baseUrl) {
      return;
    }

    const port = 3199;
    baseUrl = `http://127.0.0.1:${port}`;
    const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");

    serverProcess = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
      cwd: ROOT,
      env: { ...process.env, NODE_ENV: "production" },
      stdio: "ignore",
    });

    await waitForServer(baseUrl);
  });

  after(() => {
    if (serverProcess && !serverProcess.killed) {
      serverProcess.kill();
    }
  });

  test("all public routes return 200, hardened security headers, and zero policy leaks", async () => {
    const routes = [
      "/",
      "/privacy",
      "/terms",
      ...SERVICE_IDS.map((id) => `/services/${id}`),
      ...SECTOR_IDS.map((id) => `/sectors/${id}`),
    ];

    for (const route of routes) {
      const response = await fetch(`${baseUrl}${route}`);
      assert.equal(response.status, 200, `Expected 200 for ${route}`);

      assert.equal(response.headers.get("x-content-type-options"), "nosniff");
      assert.equal(response.headers.get("x-frame-options"), "DENY");
      assert.equal(
        response.headers.get("referrer-policy"),
        "strict-origin-when-cross-origin"
      );
      assert.ok(response.headers.get("permissions-policy"));
      assert.equal(response.headers.get("cross-origin-opener-policy"), "same-origin");

      const csp = response.headers.get("content-security-policy") || "";
      assert.match(csp, /frame-ancestors 'none'/);
      assert.match(csp, /object-src 'none'/);
      assert.match(csp, /base-uri 'self'/);

      const html = await response.text();
      const visibleText = html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
      assert.doesNotMatch(visibleText, /\bTODO\b/i, `Leaked TODO in ${route}`);
      assert.doesNotMatch(visibleText, /doNotPublish/i, `Leaked doNotPublish in ${route}`);
      assert.doesNotMatch(visibleText, /\$\d+/, `Leaked dollar pricing in ${route}`);
    }
  });

  test("homepage enforces hidden-founder and planned-items guardrails", async () => {
    const response = await fetch(`${baseUrl}/`);
    assert.equal(response.status, 200);
    const html = await response.text();

    assert.match(html, /Modernize what already works\./);
    assert.match(html, /Nikki Majernik/);
    assert.match(html, /Frameworks we use:/);

    // Founder-only stat and planned 2027-2029 training offerings must stay hidden
    assert.doesNotMatch(html, /Years of founder experience/i);
    assert.doesNotMatch(html, /Public AI Engineer cohorts/i);
    assert.doesNotMatch(html, /CloudBridge Certified AI Engineer/i);
  });

  test("unknown routes and invalid service/sector IDs trigger 404 or noindex not-found state", async () => {
    const missingRoute = await fetch(`${baseUrl}/definitely-nonexistent-route`);
    assert.equal(missingRoute.status, 404);

    for (const badPath of ["/services/nonexistent-service-id", "/sectors/nonexistent-sector-id"]) {
      const response = await fetch(`${baseUrl}${badPath}`);
      const html = await response.text();
      if (response.status !== 404) {
        assert.equal(response.status, 200);
        assert.match(html, /noindex/i, `Expected noindex meta for streamed notFound on ${badPath}`);
        assert.match(html, /could not be found/i, `Expected not-found UI on ${badPath}`);
      }
    }
  });

  test("POST /api/contact blocks type coercion, malformed JSON, CRLF injection, oversized payloads, and invalid enums", async () => {
    let ipCounter = 10;
    const nextIp = () => `198.51.100.${ipCounter++}`;

    // 1. Non-JSON Content-Type -> 415
    const plainRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        "X-Forwarded-For": nextIp(),
      },
      body: "hello",
    });
    assert.equal(plainRes.status, 415);
    assert.equal(plainRes.headers.get("x-content-type-options"), "nosniff");

    // 2. Malformed JSON -> 400
    const badJsonRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: "{bad-json",
    });
    assert.equal(badJsonRes.status, 400);

    // 3. null JSON body -> 400 (must not throw 500)
    const nullRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: "null",
    });
    assert.equal(nullRes.status, 400);

    // 4. Array JSON body -> 400 (must not throw 500)
    const arrayRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: "[]",
    });
    assert.equal(arrayRes.status, 400);

    // 5. Type-coercion payload -> 400 (must not throw 500)
    const coercionRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: JSON.stringify({
        name: 12345,
        workEmail: { evil: true },
        company: ["Acme"],
        need: "other",
        message: "Test",
      }),
    });
    assert.equal(coercionRes.status, 400);

    // 6. CRLF / control character injection -> 400
    const crlfRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: JSON.stringify({
        name: "Alice\r\nBcc: attacker@evil.test",
        workEmail: "alice@example.com",
        company: "Example Corp",
        need: "other",
        message: "Checking header sanitization.",
      }),
    });
    assert.equal(crlfRes.status, 400);

    // 7. Invalid email & invalid need enum -> 400
    const badNeedRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: JSON.stringify({
        name: "Alice",
        workEmail: "alice@example.com",
        company: "Example Corp",
        need: "invalid-enum-value",
        message: "Test message",
      }),
    });
    assert.equal(badNeedRes.status, 400);

    // 8. Oversized payload (> 16 KB) -> 413
    const hugeRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: JSON.stringify({
        name: "Alice",
        workEmail: "alice@example.com",
        company: "Example Corp",
        need: "other",
        message: "A".repeat(20000),
      }),
    });
    assert.equal(hugeRes.status, 413);

    // 9. Honeypot filled -> silent 200 without exposing errors
    const honeypotRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: JSON.stringify({
        name: "Bot",
        workEmail: "bot@example.com",
        company: "Spam LLC",
        need: "other",
        message: "Buy things",
        website: "https://spam.example",
      }),
    });
    assert.equal(honeypotRes.status, 200);
    const honeypotBody = await honeypotRes.json();
    assert.equal(honeypotBody.ok, true);

    // 10. Valid payload returns clean 503 when Resend env is unconfigured (never leaks secrets/stack)
    const validRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": nextIp(),
      },
      body: JSON.stringify({
        name: "Alice Example",
        workEmail: "alice@example.com",
        company: "Example Financial",
        need: "modernization-assessment",
        message: "Interested in a 3-week Modernization Assessment.",
      }),
    });
    assert.ok(
      validRes.status === 503 || validRes.status === 200,
      `Expected 503 (unconfigured) or 200, got ${validRes.status}`
    );
    const validBody = await validRes.json();
    assert.equal(typeof validBody.ok, "boolean");
    assert.doesNotMatch(JSON.stringify(validBody), /RESEND_API_KEY|stack|TypeError/i);
  });

  test("POST /api/contact enforces per-client rate limiting (429 after 5 requests)", async () => {
    const rateLimitIp = "203.0.113.77";
    const statuses = [];

    for (let i = 0; i < 6; i++) {
      const response = await fetch(`${baseUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Forwarded-For": rateLimitIp,
        },
        body: JSON.stringify({
          name: "Rate Test",
          workEmail: "ratetest@example.com",
          company: "Test Co",
          need: "other",
          message: "Testing rate limit boundary.",
        }),
      });
      statuses.push(response.status);
    }

    assert.ok(statuses.slice(0, 5).every((code) => code !== 429));
    assert.equal(statuses[5], 429);
  });
});
