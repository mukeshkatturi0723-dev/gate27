// Vercel Serverless Function for secure Gemini API calls (never exposes API key to frontend)
export default async function handler(req: any, res: any) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (req.method === 'GET') {
    return res.status(200).json({ configured: Boolean(apiKey) });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!apiKey) {
    return res.status(501).json({
      error: 'AI backend not configured. Set GEMINI_API_KEY in server environment variables.'
    });
  }

  try {
    const { systemPrompt, contents } = req.body || {};
    if (!Array.isArray(contents) || contents.length === 0) {
      return res.status(400).json({ error: 'Invalid request contents' });
    }

    for (const model of ['gemini-2.5-flash', 'gemini-2.0-flash']) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const upstream = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined,
          contents
        })
      });

      if (upstream.ok) {
        const data = await upstream.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return res.status(200).json({ text, model });
        }
      }
    }

    return res.status(502).json({ error: 'Upstream Gemini API did not return a valid response.' });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal AI proxy error' });
  }
}
