import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X } from 'lucide-react';
import { PROFILE, SUGGESTED_ASSISTANT_PROMPTS } from '../data/portfolioData';
import { answerFromKnowledgeBase } from '../utils/assistantMatcher';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'local' | 'gemini';
}

interface AIAssistantProps {
  liveReposCount: number;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `Hi! I'm Keshavan's AI Assistant. Ask me about his education, technical skills, projects like KinestheticBot or Aqua Medics, certifications, GitHub repositories, or how to get in touch.`,
  source: 'local',
};

export function AIAssistant({ liveReposCount }: AIAssistantProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [modeLabel, setModeLabel] = useState('Knowledge Base');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [open, messages, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || typing) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: nextHistory.slice(-6).map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
        signal: AbortSignal.timeout(12000),
      });

      if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
        const payload = (await res.json()) as {
          available?: boolean;
          source?: string;
          reply?: string;
        };
        if (payload.available && payload.reply) {
          setModeLabel('AI-Powered · Grounded');
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: 'assistant',
              text: payload.reply!,
              source: 'gemini',
            },
          ]);
          setTyping(false);
          return;
        }
      }
    } catch {
      // Gracefully fall back to the verified local knowledge base
    }

    // Brief natural reply cadence for local knowledge-base lookup
    window.setTimeout(() => {
      setModeLabel('Knowledge Base');
      const reply = answerFromKnowledgeBase(text, liveReposCount);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply,
          source: 'local',
        },
      ]);
      setTyping(false);
    }, 280);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.section
            key="assistant-panel"
            aria-label="Keshavan's AI Assistant chat"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex h-[480px] max-h-[75svh] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl glass-frosted shadow-2xl border border-[#171923]/10 dark:border-white/12"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#171923]/[0.07] dark:border-white/[0.08] bg-white/75 dark:bg-[#121622]/85">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5577FF] to-[#9B72F2] text-white shadow-sm">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-semibold text-[#171923] dark:text-[#EEF0F6] truncate">
                    Keshavan&apos;s AI Assistant
                  </h3>
                  <p className="text-[11px] text-[#5B6478] dark:text-[#9BA4BA] truncate">
                    {modeLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#5B6478] dark:text-[#9BA4BA] hover:bg-[#171923]/[0.06] dark:hover:bg-white/[0.08] hover:text-[#171923] dark:hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F8F9FC]/60 dark:bg-[#0D111C]/70">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-[1.58] ${
                      msg.role === 'user'
                        ? 'bg-[#171923] text-white dark:bg-[#5577FF] dark:text-white rounded-br-sm'
                        : 'bg-white dark:bg-[#161B2B] text-[#171923] dark:text-[#EEF0F6] border border-[#171923]/[0.07] dark:border-white/[0.08] rounded-bl-sm shadow-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">
                      {msg.text.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
                        part.startsWith('**') && part.endsWith('**') ? (
                          <strong key={idx} className="font-semibold text-[#171923] dark:text-white">
                            {part.slice(2, -2)}
                          </strong>
                        ) : (
                          part
                        ),
                      )}
                    </p>
                    {msg.role === 'assistant' && msg.id !== 'welcome' && (
                      <p className="mt-1.5 text-[10px] text-[#5B6478] dark:text-[#9BA4BA]">
                        {msg.source === 'gemini' ? 'Verified via AI' : 'Verified FAQ'}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start" aria-live="polite" aria-label="Assistant is typing">
                  <div className="rounded-2xl rounded-bl-sm bg-white dark:bg-[#161B2B] border border-[#171923]/[0.07] dark:border-white/[0.08] px-4 py-3 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5577FF] animate-bounce [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7875F8] animate-bounce [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9B72F2] animate-bounce" />
                  </div>
                </div>
              )}

              {/* Quick suggestion prompts on initial state */}
              {messages.length === 1 && !typing && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {SUGGESTED_ASSISTANT_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-xl bg-white dark:bg-[#161B2B] border border-[#171923]/[0.08] dark:border-white/[0.1] px-3 py-1.5 text-xs text-[#171923] dark:text-[#EEF0F6] hover:border-[#5577FF]/50 hover:text-[#5577FF] dark:hover:text-[#8CA4FF] transition-colors text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="flex items-center gap-2 p-3 border-t border-[#171923]/[0.07] dark:border-white/[0.08] bg-white/85 dark:bg-[#121622]/90"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Ask a question about {PROFILE.name}
              </label>
              <input
                ref={inputRef}
                id="assistant-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, contact..."
                maxLength={600}
                className="flex-1 rounded-xl bg-[#F8F9FC] dark:bg-[#0E121D] border border-[#171923]/[0.08] dark:border-white/[0.1] px-3.5 py-2.5 text-sm text-[#171923] dark:text-[#EEF0F6] placeholder:text-[#5B6478]/75 focus:outline-none focus:border-[#5577FF]"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message to assistant"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#171923] dark:bg-[#5577FF] text-white hover:bg-[#5577FF] dark:hover:bg-[#6F8CFF] transition-colors disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating orb trigger */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        aria-label={open ? "Close Keshavan's AI Assistant" : "Open Keshavan's AI Assistant"}
        aria-expanded={open}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#5577FF] to-[#9B72F2] text-white shadow-[0_14px_34px_-10px_rgba(85,119,255,0.68)] hover:shadow-[0_18px_38px_-10px_rgba(155,114,242,0.72)] transition-shadow"
      >
        <span
          aria-hidden="true"
          className="absolute inset-1 rounded-full border border-white/25"
        />
        {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </motion.button>
    </div>
  );
}
