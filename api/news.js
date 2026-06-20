// /api/news.js
// Vercel serverless function (Node.js runtime).
// Holds ANTHROPIC_API_KEY server-side — never exposed to the browser.
// Set ANTHROPIC_API_KEY in your Vercel project's Environment Variables.

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "ANTHROPIC_API_KEY is not configured on the server" });
  }

  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 2000,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        messages: [
          {
            role: "user",
            content:
              "Search for the 8 most recent FIFA World Cup 2026 news stories from today. " +
              "Include any live or just-finished matches and major storylines. " +
              "Return ONLY a raw JSON array starting with [, no markdown: " +
              '[{"h":"headline max 90 chars","s":"summary max 130 chars","src":"source","ago":"time ago"},...]',
          },
        ],
      }),
    });

    if (!upstream.ok) {
      const text = await upstream.text();
      return res.status(upstream.status).json({ error: text });
    }

    const data = await upstream.json();
    const text = (data.content || []).map((b) => b.text || "").join("\n");
    const match = text.match(/\[[\s\S]+?\]/);

    if (match) {
      const parsed = JSON.parse(match[0]);
      if (Array.isArray(parsed) && parsed.length >= 3) {
        return res.status(200).json({ items: parsed.slice(0, 8), ai: true });
      }
    }
    return res.status(200).json({ items: [], ai: false });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Unknown server error" });
  }
}
