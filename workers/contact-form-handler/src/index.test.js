// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker from "./index.js";

const ORIGIN = "https://davide.fedele.dev";
const env = {
  ALLOWED_ORIGINS: `${ORIGIN},http://localhost:3000`,
  TURNSTILE_HOSTNAMES: "davide.fedele.dev",
  TURNSTILE_SECRET: "secret",
  RESEND_API_KEY: "re_test",
  MAIL_TO: "inbox@example.com",
};

const VALID = {
  name: "Ada",
  email: "ada@example.com",
  message: "Hello!",
  "cf-turnstile-response": "token",
};

function post(fields = VALID, origin = ORIGIN) {
  const body = new FormData();
  for (const [k, v] of Object.entries(fields)) body.set(k, v);
  return new Request("https://worker.example/", {
    method: "POST",
    headers: { Origin: origin },
    body,
  });
}

const siteverify = (result) =>
  new Response(JSON.stringify(result), { status: 200 });
const PASS = { success: true, action: "contact", hostname: "davide.fedele.dev" };

let fetchMock;
beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "log").mockImplementation(() => {});
});
afterEach(() => vi.unstubAllGlobals());

const call = async (request, e = env) => {
  const res = await worker.fetch(request, e);
  return { res, body: await res.json().catch(() => null) };
};

describe("CORS and methods", () => {
  it("answers preflight with the allowed origin only", async () => {
    const res = await worker.fetch(
      new Request("https://worker.example/", { method: "OPTIONS", headers: { Origin: ORIGIN } }),
      env,
    );
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe(ORIGIN);

    const other = await worker.fetch(
      new Request("https://worker.example/", { method: "OPTIONS", headers: { Origin: "https://evil.example" } }),
      env,
    );
    expect(other.headers.get("Access-Control-Allow-Origin")).not.toBe("https://evil.example");
  });

  it("rejects anything but POST", async () => {
    const { res } = await call(new Request("https://worker.example/"));
    expect(res.status).toBe(405);
  });
});

describe("field validation", () => {
  it.each([
    ["a missing field", { ...VALID, message: "  " }],
    ["an invalid email", { ...VALID, email: "not-an-email" }],
    ["an oversized message", { ...VALID, message: "x".repeat(5001) }],
  ])("rejects %s before calling Turnstile", async (_, fields) => {
    const { res } = await call(post(fields));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("Turnstile verification", () => {
  it.each([
    ["an unsuccessful token", { ...PASS, success: false }],
    ["the wrong action", { ...PASS, action: "login" }],
    ["the wrong hostname", { ...PASS, hostname: "attacker.example" }],
  ])("rejects %s", async (_, result) => {
    fetchMock.mockResolvedValueOnce(siteverify(result));
    const { res } = await call(post());
    expect(res.status).toBe(403);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("fails closed when siteverify is unreachable", async () => {
    fetchMock.mockRejectedValueOnce(new Error("network down"));
    const { res } = await call(post());
    expect(res.status).toBe(403);
  });

  it("fails closed when the secret is missing", async () => {
    const { res } = await call(post(), { ...env, TURNSTILE_SECRET: "" });
    expect(res.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("sending", () => {
  it("sends through Resend with reply-to set and no header injection", async () => {
    fetchMock
      .mockResolvedValueOnce(siteverify(PASS))
      .mockResolvedValueOnce(new Response("{}", { status: 200 }));

    const { res, body } = await call(post({ ...VALID, name: "Ada\r\nBcc: x@y.z" }));

    expect(res.status).toBe(200);
    expect(body).toEqual({ success: true });
    const [url, init] = fetchMock.mock.calls[1];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer re_test");
    const email = JSON.parse(init.body);
    expect(email.reply_to).toBe(VALID.email);
    expect(email.subject).not.toMatch(/[\r\n]/);
  });

  it("does not call Resend in dry-run mode", async () => {
    fetchMock.mockResolvedValueOnce(siteverify(PASS));
    const { res } = await call(post(), { ...env, EMAIL_DRY_RUN: "true" });
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("returns 502 when Resend fails", async () => {
    fetchMock
      .mockResolvedValueOnce(siteverify(PASS))
      .mockResolvedValueOnce(new Response("nope", { status: 500 }));
    const { res } = await call(post());
    expect(res.status).toBe(502);
  });
});
