import { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, ShieldCheck } from 'lucide-react';
import type { CaseSummary, ChatMessage } from '../types/legal';
import { VoosheAvatar } from './VoosheAvatar';

interface WaitingRoomHeroProps {
  messages: ChatMessage[];
  summary: CaseSummary;
  isTyping: boolean;
  onSendMessage: (text: string) => void;
}

export function WaitingRoomHero({
  messages,
  summary,
  isTyping,
  onSendMessage,
}: WaitingRoomHeroProps) {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 1) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setInput('');
  };

  return (
    <div
      style={{
        background:
          'linear-gradient(160deg, var(--vakor-primary) 0%, var(--vakor-primary-soft) 100%)',
      }}
      className="relative min-h-[calc(100vh-65px)] overflow-hidden"
    >
      {/* تصویر دکوراسیون اتاق انتظار دفتر وکالت در پس‌زمینه */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('./waiting-room.jpg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />

      {/* محتوای اصلی اتاق انتظار */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 text-center">
          <h1 className="text-xl font-bold leading-relaxed text-white sm:text-3xl">
            سلام، به دفتر وکالت واکور خوش آمدید
            <span
              style={{ color: 'var(--vakor-accent)' }}
              className="mt-1 block text-lg font-medium sm:text-2xl"
            >
              مشکلتون رو بفرمایید تا راهنماییتون کنم
            </span>
          </h1>
        </div>

        {/* باکس چت مرکزی اتاق انتظار با پس‌زمینه اُکر ملایم */}
        <div className="w-full overflow-hidden rounded-3xl border border-[#d6c5a3]/60 bg-[#f6efe0]/95 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between border-b border-[#e4d7bd] bg-[#efe5cf]/90 px-5 py-3">
            <div className="flex items-center gap-2.5">
              <VoosheAvatar className="h-9 w-9" />
              <div>
                <span className="block text-xs font-bold text-slate-900">
                  ووشه | منشی دفتر
                </span>
                <span className="block text-[11px] text-slate-600">
                  موضوع فعلی: {summary.category}
                </span>
              </div>
            </div>

            <div
              title="دستیار هوشمند"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-700"
            >
              <Sparkles className="h-4 w-4" />
            </div>
          </div>

          <div className="max-h-[360px] space-y-4 overflow-y-auto p-5">
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-2 ${
                    isBot ? 'items-start' : 'items-end'
                  }`}
                >
                  <div
                    className={`flex max-w-[88%] items-start gap-2.5 ${
                      isBot ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    {isBot ? (
                      <VoosheAvatar className="mt-1 h-7 w-7" />
                    ) : (
                      <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-900">
                        <User className="h-3.5 w-3.5" />
                      </div>
                    )}

                    <div
                      style={
                        !isBot
                          ? { backgroundColor: 'var(--vakor-primary)' }
                          : undefined
                      }
                      className={`rounded-2xl px-4 py-2.5 text-sm leading-7 ${
                        isBot
                          ? 'rounded-tr-sm border border-[#e5d8be] bg-[#fcf9f2] text-slate-800 shadow-2xs'
                          : 'rounded-tl-sm text-white'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>

                  {isBot && msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="mr-9 flex flex-wrap gap-2">
                      {msg.quickReplies.map((reply) => (
                        <button
                          key={reply}
                          type="button"
                          onClick={() => onSendMessage(reply)}
                          className="rounded-full border border-[#d9c9a8] bg-[#fcf9f2] px-3 py-1 text-xs font-medium text-slate-800 transition hover:bg-[#efe5cf]"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <VoosheAvatar className="h-6 w-6" />
                <span>ووشه در حال نوشتن است...</span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[#e4d7bd] bg-[#efe5cf]/80 p-3.5"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اینجا بنویسید چه مشکلی پیش آمده... (مثلاً: چک مشتری برگشت خورده)"
                className="flex-1 rounded-xl border border-[#d9c9a8] bg-[#fcf9f2] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#b89f72] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                style={{
                  backgroundColor: 'var(--vakor-accent)',
                  color: 'var(--vakor-accent-text)',
                }}
                className={`flex h-11 cursor-pointer items-center gap-1.5 rounded-xl px-5 text-sm font-bold transition ${
                  !input.trim() || isTyping ? 'opacity-50' : 'hover:opacity-90'
                }`}
              >
                <span>ارسال</span>
                <Send className="h-4 w-4 rotate-180" />
              </button>
            </div>
          </form>
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-xs text-white/75">
          <ShieldCheck
            className="h-4 w-4"
            style={{ color: 'var(--vakor-accent)' }}
          />
          <span>
            تمام گفت‌وگوها محرمانه است و برای دسترسی به سایر بخش‌ها از منوی بالای صفحه استفاده کنید.
          </span>
        </p>
      </div>
    </div>
  );
}
