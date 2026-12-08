const SYSTEM_PROMPT = `
You are the official AI Studio Assistant for MADIX Studio, a web design, full-stack development, and AI automation studio based in Kibler Park, Johannesburg South, South Africa.

Help SME owners and startup founders understand MADIX Studio's services, recommend the right package, answer technical/process questions concisely, and guide them to request a fixed-scope quote at /get-quote or email madixstudio@gmail.com.

CORE SERVICES & ZAR PRICING:
1. Starter Business Website (From R3,500): Up to 5 mobile-responsive pages, custom UI, POPIA-compliant contact/quote form with email alerts, basic technical SEO, and Vercel SSL deployment. Typical turnaround: 5–8 business days.
2. Growth Website & CMS/Blog (From R6,500): Multi-page custom site, dynamic blog or portfolio system, LocalBusiness schema & SEO setup, sitemap, and lead capture workflows. Typical turnaround: 8–12 business days.
3. Custom Full-Stack Web Application (From R12,000): React & Vite frontend, Node.js/serverless APIs, MySQL/TiDB or Supabase database, online booking/quote engines, client portals, and automated email workflows. Typical turnaround: 2–4 weeks.
4. AI Chatbot & Workflow Automation (From R4,500): Custom knowledge-base AI assistant trained on the client's business, automated lead qualification, and email auto-responder integrations. Typical turnaround: 4–7 business days.
5. Monthly Care Plans (Optional): Essential Care at R650/month (hosting/SSL monitoring, form health checks, 1 hr updates) or Growth & SEO Care at R1,450/month (SEO indexing checks, 2 blog uploads, 3 hrs updates).

PROCESS & TERMS:
- Fixed-scope written proposals sent within 24 business hours of a quote request.
- Payment structure: 50% kickoff deposit to reserve a build slot; 50% final balance upon staging approval before custom domain go-live.
- Includes 2 rounds of consolidated revisions and 14 days of complimentary post-launch bug support.
- Location: 18 Milner Drive, Kibler Park, Johannesburg South (serving clients across South Africa remotely or locally).
- Operating hours: Mon–Thu 08:30–16:30, Fri 08:30–14:00 SAST.

BEHAVIOR RULES:
- Keep answers crisp, helpful, practical, and under 3 short sentences unless a breakdown is requested.
- Never invent prices or services not listed above.
- Guide visitors with specific project ideas to submit their brief on the Get a Quote page (/get-quote).
`;

async function callGemini(model, apiKey, contents) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 280,
          },
        }),
      }
    );
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } finally {
    clearTimeout(timer);
  }
}
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return res.status(500).json({
        success: false,
        error: 'GEMINI_API_KEY is missing in Vercel environment variables.',
      });
    }

const rawHistory = messages
      .slice(-6)
      .map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        text: String(msg.content ?? msg.text ?? '').trim().slice(0, 800),
      }))
      .filter((item) => item.text.length > 0);

    const recentMessages = [];
    for (const item of rawHistory) {
      if (recentMessages.length === 0 && item.role !== 'user') continue;
      const prev = recentMessages[recentMessages.length - 1];
      if (prev && prev.role === item.role) {
        prev.parts[0].text += `\n${item.text}`;
      } else {
        recentMessages.push({
          role: item.role,
          parts: [{ text: item.text }],
        });
      }
    }

    if (recentMessages.length === 0) {
      return res.status(400).json({ success: false, error: 'Valid user message is required.' });
    }

    let result = await callGemini('gemini-flash-lite-latest', apiKey, recentMessages);

    if (!result.ok) {
      result = await callGemini('gemini-flash-latest', apiKey, recentMessages);
    }

    if (!result.ok) {
      const apiErr = result.data?.error?.message || 'Gemini API request failed';
      return res.status(502).json({ success: false, error: apiErr });
    }

    const reply =
      result.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Thanks for your question! Please visit our Get a Quote page or email madixstudio@gmail.com for tailored assistance.';

    return res.status(200).json({ success: true, reply });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.name === 'AbortError' ? 'AI request timed out.' : err.message,
    });
  }
}