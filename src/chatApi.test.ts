// @vitest-environment node
import { ServerResponse, IncomingMessage } from "node:http";
import { Socket } from "node:net";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import chat from "../api/chat";

const upstream = vi.fn();
beforeEach(() => {
  vi.stubEnv("GEMINI_API_KEY", "test-secret");
  vi.stubGlobal("fetch", upstream);
});
afterEach(() => {
  upstream.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

async function request(prompt: unknown, method = "POST") {
  const res = new ServerResponse(new IncomingMessage(new Socket()));
  const end = vi.spyOn(res, "end");
  await chat(
    {
      method,
      headers: { "content-type": "application/json" },
      body: { prompt },
    },
    res,
  );
  return { status: res.statusCode, body: end.mock.calls[0][0] };
}

it.each([null, 12, "   ", "x".repeat(1001)])(
  "rejects invalid prompts",
  async (prompt) => {
    expect((await request(prompt)).status).toBe(400);
    expect(upstream).not.toHaveBeenCalled();
  },
);

it("rejects GET and fails closed without a key", async () => {
  vi.stubEnv("GEMINI_API_KEY", undefined);
  expect((await request("Hello", "GET")).status).toBe(405);
  expect((await request("Hello")).status).toBe(503);
  expect(upstream).not.toHaveBeenCalled();
});

it("authenticates with a server header and returns only the reply", async () => {
  upstream.mockResolvedValue(
    Response.json({
      candidates: [{ content: { parts: [{ text: "Hi" }, { text: "!" }] } }],
    }),
  );
  expect(await request("Hello")).toEqual({
    status: 200,
    body: '{"text":"Hi!"}',
  });
  const [url, options] = upstream.mock.calls[0];
  expect(url).toContain("/models/gemini-3-flash-preview:generateContent");
  const payload = JSON.parse(options.body);
  expect(payload.generationConfig.thinkingConfig).toEqual({
    thinkingLevel: "MINIMAL",
  });
  expect(options.headers["x-goog-api-key"]).toBe("test-secret");
  expect(url + options.body).not.toContain("test-secret");
  expect(payload.contents[0].parts).toEqual([
    { text: "Hello" },
  ]);
});

it("hides upstream failures", async () => {
  upstream.mockRejectedValue(new Error("test-secret"));
  const response = await request("Hello");
  expect(response.status).toBe(502);
  expect(response.body).not.toContain("test-secret");
});
