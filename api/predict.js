// /api/predict.js
// Vercel serverless function (Node.js runtime).
// Holds ANTHROPIC_API_KEY server-side — never exposed to the browser.
// Set ANTHROPIC_API_KEY in your Vercel project's Environment Variables.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "ANTHROPIC_API_KEY is not configured on the server" });
  }

  const { gr, h, a, date, venue } = req.body || {};
  if (!h || !a) {
    return res.status(400).json({ error: "Missing required fixture fields (h, a)" });
  }

  const prompt =
    `FIFA World Cup 2026 Group ${gr}: ${h} vs ${a} on ${date} at ${venue}. ` +
    `Predict this match. Reply with ONLY raw valid JSON, no markdown: ` +
    `{"homeScore":2,"awayScore":1,"result":"home_win",` +
    `"homeTopScorer":{"name":"Full Name","predictedGoals":1},` +
    `"awayTopScorer":{"name":"Full Name","predictedGoals":1},` +
    `"keyInsight":"sharp insight max 128 chars",` +
    `"winProbHome":55,"winProbDraw":25,"winProbAway":20,"confidence":74}`;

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
        max_tokens: 650,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!upstream.ok) {
      const text = await upstream.text();
      return res.status(upstream.status).json({ error: text });
    }

    const data = await upstream.json();
    const text = (data.content || []).map((b) => b.text || "").join("\n");
    const match = text.match(/\{[\s\S]+\}/);

    if (!match) {
      return res.status(502).json({ error: "Model did not return valid JSON" });
    }
    return res.status(200).json(JSON.parse(match[0]));
  } catch (err) {
    return res.status(500).json({ error: err.message || "Unknown server error" });
  }
}
