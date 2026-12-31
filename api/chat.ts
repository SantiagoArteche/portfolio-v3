import type { IncomingMessage, ServerResponse } from "node:http";
import { env } from "node:process";

type ChatRequest = Pick<IncomingMessage, "method" | "headers"> & {
  body?: unknown;
};
type ChatResponse = Pick<ServerResponse, "statusCode" | "setHeader" | "end">;

export default async function chat(req: ChatRequest, res: ChatResponse) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");
  function send(status: number, body: { error: string } | { text: string }) {
    res.statusCode = status;
    res.end(JSON.stringify(body));
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(405, { error: "Method not allowed" });
  }
  if (req.headers["sec-fetch-site"] === "cross-site")
    return send(403, { error: "Forbidden" });
  if (
    req.headers["content-type"]?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return send(415, { error: "Expected JSON" });
  const body = req.body;
  const prompt =
    body && typeof body === "object" && "prompt" in body ? body.prompt : null;
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 1000)
    return send(400, { error: "Invalid prompt" });

  const key = env.GEMINI_API_KEY;
  if (!key) return send(503, { error: "Chat unavailable" });
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt.trim() }] }],
          generationConfig: {
            maxOutputTokens: 1024,
            thinkingConfig: { thinkingLevel: "MINIMAL" },
          },
        }),
        signal: AbortSignal.timeout(15000),
      },
    );
    if (response.ok) {
      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text)
        .join("")
        .trim();
      if (text) return send(200, { text });
    }
  } catch {
    // Keep provider errors and request details private.
  }
  return send(502, { error: "Chat unavailable" });
}
