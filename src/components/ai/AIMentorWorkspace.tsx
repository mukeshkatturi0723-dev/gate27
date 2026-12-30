import React, { useMemo, useRef, useState } from 'react';
import {
  Bot,
  Copy,
  Check,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  PanelLeftClose,
  PanelLeftOpen,
  AlertTriangle
} from 'lucide-react';
import {
  AIConversation,
  AILang,
  AILevel,
  AIMessage,
  AITutorMode,
  WorkspaceId
} from '../../types';
import { sendAIMessage, getEffectiveGeminiKey } from '../../services/aiService';

interface Props {
  workspace: WorkspaceId;
  title: string;
  subtitle: string;
  conversations: AIConversation[];
  onUpdateConversations: (next: AIConversation[]) => void;
  lang: AILang;
  level: AILevel;
  onChangeLang: (l: AILang) => void;
  onChangeLevel: (lv: AILevel) => void;
  onOpenSettings: () => void;
  contextData: {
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
  };
}

const GATE_MODES: AITutorMode[] = [
  'Concept Teacher',
  'Problem Solver',
  'PYQ Expert',
  'Quiz Master',
  'Revision Mentor',
  'Doubt Solver'
];

const PLACEMENT_MODES: AITutorMode[] = [
  'Career & Code Coach',
  'Concept Teacher',
  'Problem Solver',
  'Quiz Master',
  'Doubt Solver'
];

function renderFormattedText(text: string) {
  const parts = text.split(/(```[\s\S]*?```)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const lines = part.slice(3, -3).split('\n');
      const lang = lines[0]?.trim() || '';
      const code = (lang ? lines.slice(1) : lines).join('\n');
      return (
        <pre
          key={idx}
          style={{
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-strong)',
            borderRadius: 8,
            padding: '10px 12px',
            overflowX: 'auto',
            fontSize: 12.5,
            margin: '8px 0'
          }}
        >
          {lang && <div className="muted small" style={{ marginBottom: 4 }}>{lang}</div>}
          <code>{code}</code>
        </pre>
      );
    }

    return (
      <div key={idx} style={{ whiteSpace: 'pre-wrap' }}>
        {part.split('\n').map((line, li) => {
          const formatted = line
            .split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
            .map((seg, si) => {
              if (seg.startsWith('**') && seg.endsWith('**')) {
                return <strong key={si}>{seg.slice(2, -2)}</strong>;
              }
              if (seg.startsWith('`') && seg.endsWith('`')) {
                return (
                  <code
                    key={si}
                    style={{
                      background: 'var(--bg-canvas)',
                      padding: '1px 5px',
                      borderRadius: 4,
                      border: '1px solid var(--border)',
                      fontSize: '0.9em'
                    }}
                  >
                    {seg.slice(1, -1)}
                  </code>
                );
              }
              return seg;
            });
          return (
            <div key={li} style={{ minHeight: line.trim() ? undefined : 8 }}>
              {formatted}
            </div>
          );
        })}
      </div>
    );
  });
}

export const AIMentorWorkspace: React.FC<Props> = ({
  workspace,
  title,
  subtitle,
  conversations,
  onUpdateConversations,
  lang,
  level,
  onChangeLang,
  onChangeLevel,
  onOpenSettings,
  contextData
}) => {
  const wsConversations = useMemo(
    () => conversations.filter(c => c.workspace === workspace),
    [conversations, workspace]
  );

  const [activeConvId, setActiveConvId] = useState<string>(
    wsConversations[0]?.id || ''
  );
  const [historyOpen, setHistoryOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [serverConfigured, setServerConfigured] = useState<boolean | null>(null);
  const [apiUnconfiguredBanner, setApiUnconfiguredBanner] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let active = true;
    fetch('/api/ai')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (active && data && typeof data.configured === 'boolean') {
          setServerConfigured(data.configured);
        }
      })
      .catch(() => {
        if (active) setServerConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const modes = workspace === 'gate' ? GATE_MODES : PLACEMENT_MODES;
  const activeConv =
    wsConversations.find(c => c.id === activeConvId) || wsConversations[0];

  const [mode, setMode] = useState<AITutorMode>(
    activeConv?.mode || modes[0]
  );

  const filteredConvs = wsConversations.filter(
    c =>
      !searchQuery.trim() ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.messages.some(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const quickPrompts =
    workspace === 'gate'
      ? [
          `Explain ${contextData.topicTitle || 'this topic'} from basics`,
          `Give a GATE-level numerical example for ${contextData.topicTitle || 'this topic'}`,
          `Generate 5 practice questions on ${contextData.topicTitle || 'Databases & Probability'}`,
          'Give me exam shortcuts and common traps to avoid',
          'Test my understanding with a quick 3-question check'
        ]
      : [
          `What should I focus on for Day ${contextData.placementDay || 1} of my 180-day roadmap?`,
          `Give me a ${contextData.dsaLanguage || 'Java'} DSA problem and optimal approach`,
          'Review my AI/ML project architecture and README checklist',
          'Ask me 3 technical interview questions for AI/ML Engineer',
          'Create a weekly learning review from my current progress'
        ];

  const createNewConversation = () => {
    const newConv: AIConversation = {
      id: `conv-${workspace}-${Date.now()}`,
      workspace,
      title: workspace === 'gate'
        ? `GATE: ${contextData.topicTitle || 'New Session'}`
        : `Placement: Day ${contextData.placementDay || 1} Session`,
      topicContext: contextData.topicTitle,
      mode,
      updatedAt: new Date().toISOString(),
      messages: []
    };
    onUpdateConversations([newConv, ...conversations]);
    setActiveConvId(newConv.id);
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    let targetConv = activeConv;
    let nextConversations = [...conversations];

    if (!targetConv) {
      targetConv = {
        id: `conv-${workspace}-${Date.now()}`,
        workspace,
        title: trimmed.slice(0, 42),
        topicContext: contextData.topicTitle,
        mode,
        updatedAt: new Date().toISOString(),
        messages: []
      };
      nextConversations = [targetConv, ...nextConversations];
      setActiveConvId(targetConv.id);
    }

    const userMsg: AIMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString()
    };

    const updatedMsgs = [...targetConv.messages, userMsg];
    const updatedConv: AIConversation = {
      ...targetConv,
      title: targetConv.messages.length === 0 ? trimmed.slice(0, 42) : targetConv.title,
      mode,
      updatedAt: new Date().toISOString(),
      messages: updatedMsgs
    };

    nextConversations = nextConversations.map(c =>
      c.id === updatedConv.id ? updatedConv : c
    );
    onUpdateConversations(nextConversations);
    setInput('');
    setLoading(true);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);

    const res = await sendAIMessage(trimmed, {
      workspace,
      mode,
      lang,
      level,
      ...contextData,
      history: updatedMsgs.map(m => ({ role: m.role, text: m.text }))
    });

    if (!res.configured) {
      setApiUnconfiguredBanner(true);
    }

    const botMsg: AIMessage = {
      id: `msg-b-${Date.now()}`,
      role: 'bot',
      text: res.text,
      timestamp: new Date().toISOString(),
      mode,
      isConfiguredResponse: res.configured
    };

    const finalConv: AIConversation = {
      ...updatedConv,
      updatedAt: new Date().toISOString(),
      messages: [...updatedMsgs, botMsg]
    };

    onUpdateConversations(
      nextConversations.map(c => (c.id === finalConv.id ? finalConv : c))
    );
    setLoading(false);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const handleRegenerate = async () => {
    if (!activeConv || loading) return;
    const lastUserIdx = [...activeConv.messages].reverse().findIndex(m => m.role === 'user');
    if (lastUserIdx === -1) return;
    const actualIdx = activeConv.messages.length - 1 - lastUserIdx;
    const lastUserMsg = activeConv.messages[actualIdx];
    const trimmedMsgs = activeConv.messages.slice(0, actualIdx);

    const resetConv: AIConversation = { ...activeConv, messages: trimmedMsgs };
    onUpdateConversations(conversations.map(c => (c.id === resetConv.id ? resetConv : c)));
    await sendMessage(lastUserMsg.text);
  };

  const handleFeedback = (msgId: string, fb: 'up' | 'down') => {
    if (!activeConv) return;
    const updated: AIConversation = {
      ...activeConv,
      messages: activeConv.messages.map(m => (m.id === msgId ? { ...m, feedback: fb } : m))
    };
    onUpdateConversations(conversations.map(c => (c.id === updated.id ? updated : c)));
  };

  const handleCopy = (msgId: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const hasLocalKey = Boolean(getEffectiveGeminiKey());
  const isAiReady = serverConfigured === true || hasLocalKey;
  const showConfigBanner = (serverConfigured === false && !hasLocalKey) || apiUnconfiguredBanner;

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">{title}</h1>
          <p className="v-page-subtitle">{subtitle}</p>
        </div>
        <div className="row-gap" style={{ flexWrap: 'wrap' }}>
          <select
            className="v-select"
            style={{ width: 'auto' }}
            value={mode}
            onChange={e => setMode(e.target.value as AITutorMode)}
            aria-label="Tutor Mode"
          >
            {modes.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <select
            className="v-select"
            style={{ width: 'auto' }}
            value={level}
            onChange={e => onChangeLevel(e.target.value as AILevel)}
            aria-label="Explanation Depth"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select
            className="v-select"
            style={{ width: 'auto' }}
            value={lang}
            onChange={e => onChangeLang(e.target.value as AILang)}
            aria-label="Language"
          >
            <option value="english">English</option>
            <option value="tenglish">Tenglish</option>
            <option value="telugu">తెలుగు (Telugu)</option>
          </select>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSettings}>
            <Settings size={14} /> API Config
          </button>
        </div>
      </div>

      {showConfigBanner && !isAiReady && (
        <div
          className="card row-gap"
          style={{
            justifyContent: 'space-between',
            borderColor: 'rgba(245, 158, 11, 0.35)',
            background: 'var(--warning-soft)',
            padding: '10px 14px'
          }}
        >
          <div className="row-gap small">
            <AlertTriangle size={16} color="var(--warning)" />
            <span>
              <strong>AI API Status:</strong> No client key detected. In production (Vercel), requests use the secure <code>/api/ai</code> backend if <code>GEMINI_API_KEY</code> is set; for local dev, add your key in Settings.
            </span>
          </div>
          <button type="button" className="btn btn-sm btn-secondary" onClick={onOpenSettings}>
            Configure
          </button>
        </div>
      )}

      <div className="ai-layout" style={{ gridTemplateColumns: historyOpen ? '270px 1fr' : '1fr' }}>
        {historyOpen && (
          <div className="ai-history-panel">
            <div style={{ padding: 12, borderBottom: '1px solid var(--border)' }} className="stack-sm">
              <button type="button" className="btn btn-sm" style={{ width: '100%' }} onClick={createNewConversation}>
                <Plus size={14} /> New Conversation
              </button>
              <div style={{ position: 'relative' }}>
                <Search size={13} style={{ position: 'absolute', left: 9, top: 10, color: 'var(--text-muted)' }} />
                <input
                  className="v-input"
                  style={{ paddingLeft: 28, fontSize: 12 }}
                  placeholder="Search history..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: 8 }} className="stack-sm">
              {filteredConvs.length === 0 ? (
                <p className="muted small" style={{ padding: 10 }}>No conversations found.</p>
              ) : (
                filteredConvs.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    className={`v-nav-item ${activeConv?.id === c.id ? 'active' : ''}`}
                    onClick={() => setActiveConvId(c.id)}
                  >
                    <Bot size={14} style={{ flexShrink: 0 }} />
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.title}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        <div className="ai-chat-panel">
          <div
            style={{
              padding: '10px 14px',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8
            }}
          >
            <div className="row-gap">
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                onClick={() => setHistoryOpen(o => !o)}
                title="Toggle History"
              >
                {historyOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
              </button>
              <span className="badge badge-da">{workspace === 'gate' ? 'GATE 2027 Context' : 'Placement Context'}</span>
              {contextData.topicTitle && workspace === 'gate' && (
                <span className="small muted">Topic: <strong>{contextData.topicTitle}</strong></span>
              )}
              {workspace === 'placement' && (
                <span className="small muted">Roadmap Day <strong>{contextData.placementDay || 1}/180</strong></span>
              )}
            </div>
            {activeConv && activeConv.messages.some(m => m.role === 'user') && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleRegenerate}
                disabled={loading}
              >
                <RefreshCw size={13} /> Regenerate
              </button>
            )}
          </div>

          <div className="ai-messages">
            {(!activeConv || activeConv.messages.length === 0) && (
              <div className="v-card-elevated" style={{ maxWidth: 620, margin: 'auto', textAlign: 'center' }}>
                <Sparkles size={24} color="var(--accent-blue)" style={{ marginBottom: 8 }} />
                <h3 style={{ margin: '0 0 6px' }}>{title}</h3>
                <p className="muted small" style={{ margin: '0 0 12px' }}>
                  Context-aware {mode} ({level} • {lang}). Pick a quick prompt below or ask your own question.
                </p>
              </div>
            )}

            {activeConv?.messages.map(msg => (
              <div key={msg.id} className={`ai-bubble ${msg.role}`}>
                <div className="row-gap small" style={{ marginBottom: 6, opacity: 0.75, justifyContent: 'space-between' }}>
                  <span>{msg.role === 'user' ? 'You' : `${workspace === 'gate' ? 'Guruji AI' : 'Career AI'} • ${msg.mode || mode}`}</span>
                  {msg.role === 'bot' && (
                    <div className="row-gap">
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        style={{ width: 24, height: 24 }}
                        onClick={() => handleCopy(msg.id, msg.text)}
                        title="Copy"
                      >
                        {copiedId === msg.id ? <Check size={12} /> : <Copy size={12} />}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        style={{ width: 24, height: 24, color: msg.feedback === 'up' ? 'var(--success)' : undefined }}
                        onClick={() => handleFeedback(msg.id, 'up')}
                        title="Helpful"
                      >
                        <ThumbsUp size={12} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        style={{ width: 24, height: 24, color: msg.feedback === 'down' ? 'var(--danger)' : undefined }}
                        onClick={() => handleFeedback(msg.id, 'down')}
                        title="Needs improvement"
                      >
                        <ThumbsDown size={12} />
                      </button>
                    </div>
                  )}
                </div>
                {renderFormattedText(msg.text)}
              </div>
            ))}

            {loading && (
              <div className="ai-bubble bot">
                <span className="muted small">Thinking ({mode})...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div style={{ padding: '10px 14px', borderTop: '1px solid var(--border)' }} className="stack-sm">
            <div className="row-gap" style={{ flexWrap: 'wrap' }}>
              {quickPrompts.map((qp, i) => (
                <button
                  key={i}
                  type="button"
                  className="pill-btn"
                  onClick={() => sendMessage(qp)}
                  disabled={loading}
                >
                  {qp}
                </button>
              ))}
            </div>
            <form
              className="row-gap"
              onSubmit={e => {
                e.preventDefault();
                sendMessage(input);
              }}
            >
              <input
                className="v-input"
                placeholder={`Ask ${workspace === 'gate' ? 'Guruji AI' : 'Career AI'} anything...`}
                value={input}
                onChange={e => setInput(e.target.value)}
                disabled={loading}
              />
              <button type="submit" className="btn" disabled={loading || !input.trim()}>
                <Send size={14} /> Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
