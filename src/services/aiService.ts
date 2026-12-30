import { TOPICS } from '../data/topics';
import { AILang, AILevel, AITutorMode, WorkspaceId } from '../types';

export interface AIRequestContext {
  workspace: WorkspaceId;
  mode: AITutorMode;
  lang: AILang;
  level: AILevel;
  topicId?: string;
  topicTitle?: string;
  gatePaper?: 'DA' | 'CS';
  solvedCount?: number;
  masteredCount?: number;
  mockCount?: number;
  errorCount?: number;
  placementDay?: number;
  dsaSolvedCount?: number;
  dsaLanguage?: string;
  activeProjectsCount?: number;
  history?: { role: 'user' | 'bot'; text: string }[];
}

export interface AIResponseResult {
  text: string;
  configured: boolean;
  error?: string;
}

export function getEffectiveGeminiKey(): string {
  const local = (typeof localStorage !== 'undefined' ? localStorage.getItem('gate_gemini_key') : '') || '';
  const envKey = (import.meta as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY || '';
  return local.trim() || envKey.trim();
}

export function buildSystemPrompt(ctx: AIRequestContext): string {
  const langInstr =
    ctx.lang === 'telugu'
      ? 'Respond in Telugu script (తెలుగు) while keeping technical CS/AI terms in English.'
      : ctx.lang === 'tenglish'
      ? 'Respond in clear Telugu-English (Tenglish in Roman script) with crisp technical accuracy.'
      : 'Respond in clear, structured, professional English.';

  const levelInstr = `Explain at a ${ctx.level} depth.`;

  if (ctx.workspace === 'gate') {
    const topicObj = ctx.topicId ? TOPICS.find(t => t.id === ctx.topicId) : undefined;
    const topicNotes = topicObj
      ? `Active Topic: ${topicObj.title} (${topicObj.paper}, ${topicObj.marks}). Intuition: ${topicObj.intuition}. Key Tricks: ${topicObj.tricks.slice(0, 3).join('; ')}`
      : `Active Topic: ${ctx.topicTitle || 'General GATE Preparation'}`;

    return `You are Guruji AI, an expert GATE 2027 CS & DA tutor in VinsiOS.
Mode: ${ctx.mode}.
Primary Paper: GATE ${ctx.gatePaper || 'DA'} (14 Feb 2027); Secondary: GATE CS (6-7 Feb 2027).
${topicNotes}
Student Progress: ${ctx.solvedCount ?? 0} practice problems solved, ${ctx.masteredCount ?? 0} topics mastered, ${ctx.mockCount ?? 0} mocks attempted, ${ctx.errorCount ?? 0} logged mistakes.
${levelInstr}
${langInstr}
Guidelines:
- Give step-by-step reasoning, formulas, code or numerical examples, and exam-oriented shortcuts.
- Never claim an answer is officially verified by IIT/GATE unless it is an established standard fact.
- Use Markdown formatting (headings, bullet points, fenced code blocks, tables) for readability.`;
  }

  return `You are Career AI, a senior AI/ML & Software Engineering mentor and Mock Interviewer in VinsiOS.
Mode: ${ctx.mode}.
Candidate: Katturi Mukesh | B.Tech CSE (AI), 2024-2028 | CGPA: 8.3/10 | VIIT, Visakhapatnam.
Internships: AI Intern @ Codec Technologies (Sentix AI, CineMatch AI) & ML Intern @ EduSkills Academy (Customer Sentiment Pipeline + Flask + Power BI).
Projects: Customer Churn Prediction (XGBoost, RF, SMOTE, Streamlit), Twitter Sentiment Platform (TypeScript + Python NLP), SmartExit (ESP32, RFID RC522, Servo, Firebase, JS), Movie Recommendation System (TF-IDF + TMDB API).
Progress: Roadmap Day ${ctx.placementDay ?? 1}/180, ${ctx.dsaSolvedCount ?? 0} problems solved (${ctx.dsaLanguage || 'Java'}), ${ctx.activeProjectsCount ?? 0} portfolio projects tracked.
${levelInstr}
${langInstr}
Guidelines:
- Teach from Foundation to Company-Level clearly. When running mock interviews, ask one sharp follow-up question at a time on Sentix AI, Customer Churn (SMOTE), SmartExit, DSA, or SQL, and critique answers constructively.
- Never invent user achievements, skills, certifications, or job offers.
- Use Markdown formatting (headings, bullet points, fenced code blocks, tables) for readability.`;
}

export async function sendAIMessage(query: string, ctx: AIRequestContext): Promise<AIResponseResult> {
  const sysPrompt = buildSystemPrompt(ctx);
  const recent = (ctx.history || []).slice(-10).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));
  const contents = [...recent, { role: 'user', parts: [{ text: query }] }];

  // 1. Try secure backend proxy (/api/ai) first
  try {
    const proxyRes = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ systemPrompt: sysPrompt, contents })
    });
    if (proxyRes.ok) {
      const data = await proxyRes.json();
      if (data?.text) {
        return { text: data.text, configured: true };
      }
    }
  } catch {
    // Backend proxy not running (e.g. local Vite dev); fall through to client-configured key if present
  }

  // 2. Try user-configured API key (for local/BYOK usage)
  const apiKey = getEffectiveGeminiKey();
  if (!apiKey) {
    return {
      configured: false,
      text:
        'AI API is not configured yet.\n\nTo enable live Guruji AI & Career AI responses:\n- **Deployed (Vercel):** Set `GEMINI_API_KEY` in your Vercel project environment variables (`/api/ai` will handle requests securely without exposing keys).\n- **Local Development:** Open **Settings → AI Configuration** and add your Gemini API key.'
    };
  }

  let lastStatus = 0;
  for (const model of ['gemini-2.5-flash', 'gemini-2.0-flash']) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sysPrompt }] },
          contents
        })
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return { text, configured: true };
      } else {
        lastStatus = res.status;
      }
    } catch {
      // try next model
    }
  }

  return {
    configured: true,
    error: `HTTP ${lastStatus || 'Network Error'}`,
    text: `Unable to reach the Gemini API (${lastStatus ? `HTTP ${lastStatus}` : 'Network Error'}). Please verify your API key in Settings and your internet connection.`
  };
}
