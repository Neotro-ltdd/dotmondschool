import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, RotateCcw, ChevronDown, Send, Copy, Check } from 'lucide-react';
import { askAiAssistant } from '../../services/api';
import { useTenant } from '../../context/TenantContext';
import { useAuth } from '../../context/AuthContext';
import './AiChatbot.css';

export interface AiContextItem {
  entityType: string;
  entityName: string;
  contextSummary: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  isError?: boolean;
}

interface AiChatbotProps {
  currentContext?: AiContextItem | null;
}

const INITIAL_WELCOME: ChatMessage = {
  id: 'welcome',
  sender: 'ai',
  text: 'Hello! I am Neotro AI, your School Management Assistant.\n\nClick a quick prompt below or ask any question about attendance, report cards, student records, or school operations.',
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

const QUICK_PROMPTS = [
  'How do I authorize manual class attendance?',
  'Why is a student report card missing scores?',
  'How does ID card gate clocking work?',
  'How do I configure a holiday in Term Setup?',
];

export const AiChatbot: React.FC<AiChatbotProps> = ({ currentContext = null }) => {
  const { isAuthenticated } = useAuth();
  const { schoolName, logoUrl, primaryColor } = useTenant();
  const shortSchoolName = schoolName.replace(/\s+School$/i, '').trim() || schoolName;
  const assistantName = `${shortSchoolName} Assistant`;
  const accentColor = primaryColor || '#10b981';

  const welcomeMessage: ChatMessage = {
    id: 'welcome',
    sender: 'ai',
    text: `Hello! I am ${assistantName}.\n\nClick a quick prompt below or ask any question about attendance, report cards, student records, or school operations.`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleClearChat = () => {
    setMessages([
      {
        ...welcomeMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setInput('');
  };

  const handleClose = () => {
    setIsOpen(false);
    handleClearChat();
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleSend = async (promptOverride?: string) => {
    const question = (promptOverride ?? input).trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptOverride) setInput('');
    setLoading(true);

    try {
      const explanation = await askAiAssistant({
        entityType: currentContext?.entityType ?? 'General',
        entityName: currentContext?.entityName ?? 'School Workspace',
        contextSummary: currentContext?.contextSummary ?? 'No specific record selected.',
        userQuestion: question,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'ai',
          text: explanation,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'ai',
          text: err?.message || 'Unable to reach Neotro AI right now. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || !window.location.pathname.startsWith('/dashboard')) {
    return null;
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        className="ai-trigger-btn"
        style={{ '--ai-accent': accentColor, borderColor: accentColor } as React.CSSProperties}
        onClick={() => setIsOpen(true)}
        aria-label={`Open ${assistantName}`}
      >
        <div className="ai-trigger-icon-wrap" style={{ background: `${accentColor}22`, color: accentColor }}>
          {logoUrl ? (
            <img src={logoUrl} alt={schoolName} className="ai-brand-logo" />
          ) : (
            <Sparkles size={18} />
          )}
          <span className="ai-status-dot" style={{ background: accentColor }} />
        </div>
        <div>
          <div className="ai-trigger-title">{assistantName}</div>
          <div className="ai-trigger-subtitle">{schoolName}</div>
        </div>
      </button>
    );
  }

  return (
    <div
      className="ai-drawer"
      style={{ '--ai-accent': accentColor } as React.CSSProperties}
      role="dialog"
      aria-label={assistantName}
    >
      {/* Header */}
      <div className="ai-header">
        <div className="ai-header-left">
          <div className="ai-header-badge" style={{ background: `${accentColor}22`, color: accentColor }}>
            {logoUrl ? (
              <img src={logoUrl} alt={schoolName} className="ai-brand-logo" />
            ) : (
              <Sparkles size={17} />
            )}
          </div>
          <div>
            <div className="ai-header-title-row">
              <span className="ai-header-title">{assistantName}</span>
              <span className="ai-live-pill" style={{ background: `${accentColor}22`, color: accentColor, borderColor: `${accentColor}55` }}>
                Live
              </span>
            </div>
            <div className="ai-header-subtitle">{schoolName}</div>
          </div>
        </div>

        <div className="ai-header-actions">
          <button
            type="button"
            className="ai-icon-btn"
            onClick={handleClearChat}
            title="Clear Chat"
            aria-label="Clear Chat"
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            className="ai-icon-btn"
            onClick={handleClose}
            title="Close"
            aria-label="Close"
          >
            <ChevronDown size={18} />
          </button>
        </div>
      </div>

      {/* Context Banner */}
      {currentContext && (
        <div className="ai-context-banner">
          <span className="ai-context-label">
            Context: <strong>{currentContext.entityName}</strong>
          </span>
          <button
            type="button"
            className="ai-context-btn"
            onClick={() => handleSend(`Analyze ${currentContext.entityName} (${currentContext.entityType})`)}
            disabled={loading}
          >
            Analyze {currentContext.entityType}
          </button>
        </div>
      )}

      {/* Message List */}
      <div className="ai-messages">
        {messages.map((msg) =>
          msg.sender === 'user' ? (
            <div key={msg.id} className="ai-msg-row-user">
              <div className="ai-bubble-user">
                <div>{msg.text}</div>
                <div className="ai-msg-meta-user">{msg.timestamp}</div>
              </div>
            </div>
          ) : (
            <div key={msg.id} className="ai-msg-row-ai">
              <div className="ai-avatar" style={{ background: `${accentColor}22`, color: accentColor }}>
                {logoUrl ? (
                  <img src={logoUrl} alt={schoolName} className="ai-brand-logo" style={{ width: 18, height: 18 }} />
                ) : (
                  <Sparkles size={14} />
                )}
              </div>
              <div className={`ai-bubble-ai ${msg.isError ? 'ai-bubble-error' : ''}`}>
                <div>{msg.text}</div>
                <div className="ai-msg-meta">
                  <span>{msg.timestamp}</span>
                  {!msg.isError && (
                    <button
                      type="button"
                      className="ai-copy-btn"
                      onClick={() => handleCopy(msg.id, msg.text)}
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check size={11} /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={11} /> Copy
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ),
        )}

        {loading && (
          <div className="ai-loading-row">
            <Sparkles size={15} className="ai-spin" style={{ color: accentColor }} />
            <span>{assistantName} is thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompt Chips */}
      <div className="ai-chips-row">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="ai-chip"
            onClick={() => handleSend(prompt)}
            disabled={loading}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="ai-input-bar">
        <input
          type="text"
          className="ai-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder={`Ask ${assistantName} anything...`}
          disabled={loading}
        />
        <button
          type="button"
          className="ai-send-btn"
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          aria-label="Send message"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};
