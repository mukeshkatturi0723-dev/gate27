import { TOPICS } from './data/topics';
import { FORMULAS } from './data/formulas';
import { PracticeProblem } from './types';

export type AILang = 'tenglish' | 'english' | 'telugu';

export interface MentorContext {
  topicId?: string;
  topicTitle?: string;
  solvedCount?: number;
  masteredCount?: number;
  mockCount?: number;
  history?: { role: 'user' | 'bot'; text: string }[];
}

export function getEffectiveGeminiKey(): string {
  const local = (typeof localStorage !== 'undefined' ? localStorage.getItem('gate_gemini_key') : '') || '';
  const envKey = (import.meta as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY || '';
  return (local.trim() || envKey.trim());
}

export async function askGurujiAI(
  query: string,
  lang: AILang,
  context: MentorContext = {}
): Promise<string> {
  const apiKey = getEffectiveGeminiKey();
  if (apiKey) {
    const langInstr =
      lang === 'telugu'
        ? 'Reply in Telugu script (తెలుగు) using simple English technical terms.'
        : lang === 'tenglish'
        ? "Reply in friendly Telugu-English (Tenglish, Roman script like 'Chudu Mukesh, idi chala easy...') like a caring GATE Top-1 ranker teacher."
        : 'Reply in clear, encouraging English like a GATE Top-1 ranker teacher.';

    const topicObj = context.topicId ? TOPICS.find(t => t.id === context.topicId) : undefined;
    const topicSummary = topicObj
      ? `Topic Notes: ${topicObj.intuition} | Tricks: ${topicObj.tricks.slice(0, 2).join('; ')}`
      : '';

    const sysPrompt = `You are Guruji AI, Mukesh's personal GATE 2027/2028 CS & DA mentor.
Student: Katturi Mukesh, B.Tech CSE (AI), SC category, beginner who finds maths hard, aiming 50+ marks.
Primary paper: GATE DA (14 Feb 2027). Secondary: GATE CS (6-7 Feb 2027).
Current topic: ${context.topicTitle || 'General'}. ${topicSummary}
Progress: ${context.solvedCount ?? 0} problems solved, ${context.masteredCount ?? 0} topics mastered, ${context.mockCount ?? 0} mocks taken.
${langInstr}
Respond naturally like Gemini AI: read the exact question, give clear step-by-step intuition, examples, and exam tricks. Remember previous turns in this chat.`;

    const recent = (context.history || []).slice(-8).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));
    const contents = [...recent, { role: 'user', parts: [{ text: query }] }];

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
          if (text) return text;
        } else {
          lastStatus = res.status;
        }
      } catch {
        // try next model or fallback
      }
    }

    const offline = localTeacherAnswer(query, lang, context);
    const errNote = lastStatus
      ? `⚠️ *(Gemini API returned HTTP ${lastStatus} — check your API key or referrer restriction in ⚙️. Showing offline teacher answer below:)*\n\n`
      : `⚠️ *(Network offline or Gemini unreachable — showing offline teacher answer below:)*\n\n`;
    return errNote + offline;
  }

  return localTeacherAnswer(query, lang, context);
}

const KNOWN_SHORT_TERMS = new Set([
  'ai', 'ml', 'da', 'cs', 'os', 'cn', 'db', 'er', 'ra', 'ga', 'sc', 'pk', 'fk',
  '1nf', '2nf', '3nf', 'bcnf', 'sql', 'bfs', 'dfs', 'bst', 'avl', 'svm', 'pca',
  'knn', 'nat', 'msq', 'mcq', 'pyq', 'tcp', 'udp', 'ip', 'coa', 'toc', 'cd', 'np',
  'dp', 'll', 'std', 'pdf', 'cdf', 'pmf', 'roc', 'auc', 'mse', 'mae', 'olap', 'etl'
]);

function isUnclearOrGibberish(raw: string): boolean {
  const cleaned = raw.trim().toLowerCase();
  if (cleaned.length < 2) return true;
  const alphaOnly = cleaned.replace(/[^a-z0-9\u0C00-\u0C7F\s]/g, '').trim();
  if (!alphaOnly) return true;
  const words = alphaOnly.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    const w = words[0];
    if (KNOWN_SHORT_TERMS.has(w)) return false;
    if (w.length <= 2) return true;
    // Detect random consonant mashes like "xdgfgg" (no vowels & not a known acronym)
    if (!/[aeiou\u0C00-\u0C7F]/.test(w) && w.length >= 4) return true;
    // Repeated same char like "ffff"
    if (/^(.)\1+$/.test(w)) return true;
  }
  return false;
}

function tokenize(text: string): string[] {
  const stop = new Set([
    'the', 'is', 'are', 'was', 'were', 'am', 'be', 'to', 'of', 'and', 'or', 'in', 'on', 'at',
    'for', 'with', 'this', 'that', 'these', 'those', 'what', 'how', 'why', 'when', 'where',
    'which', 'who', 'can', 'will', 'do', 'does', 'did', 'have', 'has', 'had', 'my', 'me',
    'you', 'your', 'about', 'from', 'into', 'like', 'tell', 'explain', 'give', 'please',
    'sir', 'guruji', 'mukesh', 'help', 'doubt', 'question', 'gate', 'exam', '2027'
  ]);
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2 && !stop.has(w));
}

function localTeacherAnswer(query: string, lang: AILang, context: MentorContext): string {
  const raw = query.trim();
  const q = raw.toLowerCase();

  // 1. Handle gibberish / typo / too short inputs honestly
  if (isUnclearOrGibberish(raw)) {
    if (lang === 'telugu') {
      return `ముఖేష్, "${raw}" నాకు అర్థం కాలేదు 😅. దయచేసి మీ సందేహాన్ని స్పష్టంగా టైప్ చేయండి (ఉదా: "ER model min tables", "SQL NULL trap", "is this resource enough for 50 marks?").`;
    }
    if (lang === 'tenglish') {
      return `Arre Mukesh, "${raw}" ardam kaledu 😅! Typo ayyinda? Mee real doubt type chey — for example:\n• "is this resource enough to crack GATE?"\n• "ER model 1:N vs M:N min tables"\n• "SQL NOT IN NULL trap"\n• "Bayes theorem easy trick"`;
    }
    return `Mukesh, I didn't understand "${raw}" 😅. Please type your actual GATE question or topic (for example: "ER model min tables", "NOT IN with NULL", "Bayes theorem", or "is this resource enough?").`;
  }

  // 2. Greeting
  if (/^(hi|hello|hey|namaste|namaskaram|good morning|good evening)\b/.test(q) && q.split(/\s+/).length <= 4) {
    if (lang === 'tenglish') {
      return `Namaskaram Mukesh! 👋 Nenu ready ga unnanu. Eroju manam ${context.topicTitle ? `**${context.topicTitle}**` : 'Databases / Aptitude'} lo strong avudam. Mee doubt adugu!`;
    }
    if (lang === 'telugu') {
      return `నమస్కారం ముఖేష్! 👋 ఈరోజు మనం ${context.topicTitle ? `**${context.topicTitle}**` : 'GATE 2027'} పై దృష్టి పెడదాం. మీ సందేహం అడగండి!`;
    }
    return `Hello Mukesh! 👋 Ready to help you crack GATE 2027 (50+ target). Ask me any concept doubt, formula, or strategy question!`;
  }

  // 3. "Is this resource enough to crack GATE?" / Books / Preparation sufficiency
  if (
    q.includes('enough') ||
    q.includes('sufficient') ||
    q.includes('resource') ||
    q.includes('crack gate') ||
    q.includes('only this') ||
    q.includes('book') ||
    q.includes('textbook')
  ) {
    if (lang === 'tenglish') {
      return (
        `Chudu Mukesh, honest mentor answer cheptanu — **50+ marks (SC category lo top rank!)** tecchukodaniki ee app lo unna material **chala strong base**, kaani **3 rules** follow avvali:\n\n` +
        `1️⃣ **Ee App lo em undi**: Anni 24 GATE DA+CS topics ki detailed theory, Quick Check quizzes, Hints + Step-by-Step Approach tho practice problems, 25+ Mock Tests, Virtual Calculator & 1-4-12 Revision Queue.\n` +
        `2️⃣ **Idi saripotunda?**: Concept + 50+ marks ki **90% saripotundi** — *provided* nuvvu kevalam theory chadavakunda **prathi topic lo unna anni Practice Arena problems** solve cheyali & mistake log rayali.\n` +
        `3️⃣ **Extra ga 10% em cheyali**:\n` +
        `• **Official GATE PYQs (2024, 2025, 2026 DA + CS)** compulsory ga **Exam Arena** lo timer tho rayi.\n` +
        `• Ekkadaaina video explanation kavali ante **Resources tab** lo NPTEL (Prof. Ravindran ML / Naveen Garg DSA) free lectures chudu.\n` +
        `• Nee current progress: **${context.solvedCount ?? 0} problems solved**, **${context.mockCount ?? 0} mocks**. Daily 15–20 problems + 1 mock/week cheste 50+ pakka vasthayi!`
      );
    }
    if (lang === 'telugu') {
      return (
        `ముఖేష్, నిజాయితీగా చెప్తున్నాను — **50+ మార్కులు (SC కేటగిరీలో మంచి ర్యాంక్)** సాధించడానికి ఈ యాప్ **90% సరిపోతుంది**, కానీ ఈ 3 నియమాలు పాటించాలి:\n\n` +
        `1️⃣ కేవలం థియరీ చదవకుండా ప్రతి టాపిక్‌లోని **అన్ని Practice Arena ప్రశ్నలు** Hints సహాయంతో మీరే సాల్వ్ చేయండి.\n` +
        `2️⃣ **Exam Arena** లో టైమర్ + Virtual Calculator తో **Official GATE PYQs & Full Mocks** రాయండి.\n` +
        `3️⃣ ఏదైనా టాపిక్ వీడియో కావాలంటే Resources లోని NPTEL ఉచిత లెక్చర్స్ చూడండి.`
      );
    }
    return (
      `Honest mentor answer, Mukesh: **Yes, for your 50+ marks goal (way above SC cutoff ~23–26), this studio covers ~90% of what you need** — *if* you use it actively:\n\n` +
      `1. **Don't just read theory**: Solve **every problem** in each topic's Practice Arena using Hints & Approach before revealing the solution.\n` +
      `2. **Do the remaining 10%**: Attempt the **Official GATE DA/CS PYQs** & timed Full Mocks in **Exam Arena** using the built-in **Virtual Calculator**.\n` +
      `3. **When stuck**: Use the **Resources** tab (NPTEL / GateOverflow) for deep video lectures on any weak chapter.\n` +
      `📊 Your current stats: **${context.solvedCount ?? 0} problems solved**, **${context.masteredCount ?? 0} topics mastered**, **${context.mockCount ?? 0} mocks completed**.`
    );
  }

  // 4. Weak in maths / Beginner / SC category / Cutoff / Study plan
  if (
    q.includes('weak') ||
    q.includes('math') ||
    q.includes('beginner') ||
    q.includes('cutoff') ||
    q.includes('sc category') ||
    q.includes('start') ||
    q.includes('plan') ||
    q.includes('50') ||
    q.includes('today')
  ) {
    if (lang === 'tenglish') {
      return (
        `Chudu Mukesh, beginner & maths koncham tough anipinchina **50+ marks** easy ga ravachu — ee exact order follow avvu:\n\n` +
        `🎯 **Target Breakup (55 Marks Safe)**:\n` +
        `• **General Aptitude**: 12–13 / 15 (No heavy maths — percentages, clocks, verbal, spatial!)\n` +
        `• **Databases + Warehouse**: 14–16 / 18 (ER model, SQL, Normalization — pure logic, zero calculus!)\n` +
        `• **Python & DSA**: 11–13 / 14 (Code tracing, Stack/Queue/BST/BFS)\n` +
        `• **ML & AI**: 10–12 / 18 (Decision Trees, KNN, Linear Regression, Search)\n` +
        `• **Probability & Linear Algebra**: 8–10 / 29 (Only high-yield Bayes, Eigenvalues, Rank — skip tough proofs!)\n\n` +
        `📌 **Eroju Mission**: Today's Mission tab lo unna topic open chesi, Theory + Quick Check + **anni Practice Arena problems** complete chey!`
      );
    }
    return (
      `Mukesh, even if Maths feels tough right now, you can comfortably hit **50+ marks** with this scoring order:\n\n` +
      `• **Phase 1 (Zero Heavy Maths — 38+ Marks)**: General Aptitude (15m) + Databases & SQL (18m) + Python/DSA (14m).\n` +
      `• **Phase 2 (Concept-driven — 18+ Marks)**: ML & AI Search/Logic.\n` +
      `• **Phase 3 (Targeted Maths)**: Bayes' Theorem, Standard Distributions (Poisson/Normal), Matrix Rank & Eigenvalues.\n` +
      `SC qualifying cutoff is typically ~23–26 marks, so 50+ gives you a huge margin!`
    );
  }

  // 5. Exam strategy / 3-pass / negative marking / time management
  if (q.includes('pass') || q.includes('strategy') || q.includes('guess') || q.includes('negative') || q.includes('time')) {
    return (
      `🏆 **GATE 3-Pass Strategy (180 Minutes)** for Mukesh:\n` +
      `• **Pass 1 (0–70 min)**: Solve General Aptitude + direct 1-mark/2-mark sure-shot questions. If a question takes >2 min, mark for review and move on!\n` +
      `• **Pass 2 (70–145 min)**: Solve medium calculation questions (SQL, Eigenvalues, Bayes, Code tracing). Follow the **3-Minute Rule**.\n` +
      `• **Pass 3 (145–180 min)**: Attempt **ALL NAT & MSQ** questions (zero negative marking!) and re-check marked MCQs.\n` +
      `⚠️ Never blind-guess 4-option MCQs (-1/3 and -2/3 penalty kills scores).`
    );
  }

  // 6. Ask about current topic explicitly
  if (
    (q.includes('this topic') || q.includes('current topic') || q.includes('summarize') || q.includes('trick')) &&
    context.topicId
  ) {
    const cur = TOPICS.find(t => t.id === context.topicId);
    if (cur) {
      return (
        `📘 **${cur.title}** (${cur.priority} • ${cur.marks})\n\n` +
        `🧠 **Intuition**: ${cur.intuition}\n\n` +
        `🗣️ **Mentor Tip**: ${cur.tenglishTip}\n\n` +
        `⚡ **Top Tricks**:\n${cur.tricks.slice(0, 3).map(t => `• ${t}`).join('\n')}\n\n` +
        `⚠️ **Common Traps**:\n${cur.mistakes.slice(0, 2).map(m => `• ${m}`).join('\n')}`
      );
    }
  }

  // 7. Deep Concept / Formula / Problem Search across all topics
  const tokens = tokenize(raw);
  if (tokens.length > 0) {
    type MatchHit = { score: number; title: string; body: string };
    const hits: MatchHit[] = [];

    for (const topic of TOPICS) {
      // Score concept sections individually so we answer the SPECIFIC doubt
      for (const sec of topic.concepts) {
        const hay = `${topic.title} ${sec.heading} ${sec.detail}`.toLowerCase();
        let score = 0;
        for (const tok of tokens) {
          if (sec.heading.toLowerCase().includes(tok)) score += 4;
          else if (hay.includes(tok)) score += 2;
        }
        if (score >= 4 || (tokens.length === 1 && score >= 2)) {
          hits.push({
            score,
            title: `${topic.title} → ${sec.heading}`,
            body: `${sec.detail}${sec.quickCheck ? `\n\n✅ **Quick Check**: ${sec.quickCheck.q} (Ans: ${sec.quickCheck.ans} — ${sec.quickCheck.exp})` : ''}`
          });
        }
      }

      // Score tricks & mistakes
      for (const tr of topic.tricks) {
        const low = tr.toLowerCase();
        const score = tokens.reduce((s, tok) => s + (low.includes(tok) ? 3 : 0), 0);
        if (score >= 3) {
          hits.push({ score, title: `${topic.title} → Topper Trick`, body: `⚡ ${tr}` });
        }
      }
      for (const mk of topic.mistakes) {
        const low = mk.toLowerCase();
        const score = tokens.reduce((s, tok) => s + (low.includes(tok) ? 3 : 0), 0);
        if (score >= 3) {
          hits.push({ score, title: `${topic.title} → Common Mistake`, body: `⚠️ ${mk}` });
        }
      }
    }

    // Score formulas
    for (const cat of FORMULAS) {
      for (const item of cat.items) {
        const low = `${cat.category} ${item}`.toLowerCase();
        const score = tokens.reduce((s, tok) => s + (low.includes(tok) ? 3 : 0), 0);
        if (score >= 3) {
          hits.push({ score, title: `Formula (${cat.category})`, body: `📐 ${item}` });
        }
      }
    }

    if (hits.length > 0) {
      hits.sort((a, b) => b.score - a.score);
      const top = hits.slice(0, 2);
      const prefix =
        lang === 'tenglish'
          ? `Chudu Mukesh, nee question ("${raw}") ki exact GATE explanation idi:\n\n`
          : lang === 'telugu'
          ? `ముఖేష్, మీ ప్రశ్న ("${raw}") కు సమాధానం:\n\n`
          : `Here is the exact answer for "${raw}", Mukesh:\n\n`;
      return prefix + top.map(h => `**${h.title}**\n${h.body}`).join('\n\n---\n\n');
    }
  }

  // 8. Honest "not found in offline bank" instead of dumping unrelated topic!
  if (lang === 'tenglish') {
    return (
      `Mukesh, "${raw}" meeda na offline notes lo exact match dorakaledu 🤔.\n\n` +
      `💡 **Nuvvu ivi try cheyochu**:\n` +
      `• Specific concept keyword type chey (e.g. \`ER model\`, \`NOT IN NULL\`, \`BCNF\`, \`Bayes\`, \`Eigenvalues\`, \`Master theorem\`, \`Deadlock\`, \`TCP\`).\n` +
      `• Leda paina **🔑 Gemini API Key** button click chesi free Gemini key paste cheste, nenu **eh question aina** (custom doubts, code, numericals) live ga solve chestanu!`
    );
  }
  return (
    `Mukesh, I couldn't find an exact match for "${raw}" in my offline notes 🤔.\n\n` +
    `Try asking with a specific concept keyword (like \`ER model\`, \`BCNF\`, \`NOT IN NULL\`, \`Bayes\`, \`Eigenvalues\`, \`Deadlock\`, \`TCP\`), or add a free **Gemini API Key** above for live AI answers on any custom problem!`
  );
}

export async function generateAIPracticeQuestion(
  topicTitle: string,
  paper: string
): Promise<{ problem?: PracticeProblem; error?: string }> {
  const apiKey = getEffectiveGeminiKey();
  if (!apiKey) {
    return { error: 'Please paste your existing Gemini API Key in Guruji AI (⚙️) first!' };
  }
  try {
    const prompt = `Create ONE original GATE ${paper} 2027 practice question on "${topicTitle}" for a beginner aiming for 50+ marks.
Return ONLY valid JSON (no markdown fences) with this exact shape:
{
  "title": "Short title",
  "difficulty": "Medium",
  "type": "MCQ",
  "marks": 2,
  "q": "Clear GATE-style question text",
  "opts": ["Option A", "Option B", "Option C", "Option D"],
  "ans": "B",
  "hints": ["Hint 1", "Hint 2"],
  "approach": ["Step 1", "Step 2"],
  "solution": "Concise final explanation"
}`;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] })
    });
    if (!res.ok) return { error: `Gemini API error (${res.status}). Check your key.` };
    const data = await res.json();
    const rawText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return { error: 'Could not parse AI question JSON. Try again.' };
    const parsed = JSON.parse(jsonMatch[0]);
    return {
      problem: {
        id: `ai-${Date.now()}`,
        title: parsed.title || `${topicTitle} (AI Extra)`,
        difficulty: parsed.difficulty === 'Easy' || parsed.difficulty === 'GATE-Level' ? parsed.difficulty : 'Medium',
        type: parsed.type === 'NAT' || parsed.type === 'MSQ' ? parsed.type : 'MCQ',
        marks: Number(parsed.marks) || 2,
        q: String(parsed.q || ''),
        opts: Array.isArray(parsed.opts) ? parsed.opts.map(String) : undefined,
        ans: parsed.ans || 'A',
        hints: Array.isArray(parsed.hints) ? parsed.hints.map(String) : ['Think step by step.'],
        approach: Array.isArray(parsed.approach) ? parsed.approach.map(String) : ['Apply the core formula.'],
        solution: String(parsed.solution || '')
      }
    };
  } catch {
    return { error: 'Network/API error while generating question.' };
  }
}
