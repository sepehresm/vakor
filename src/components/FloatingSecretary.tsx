import { useState, useEffect, useRef } from 'react';
import { X, Send } from 'lucide-react';
import type { ChatMessage, OfficeSection } from '../types/legal';
import { SECTION_INFO } from '../data/mockData';
import { VoosheAvatar } from './VoosheAvatar';

interface FloatingSecretaryProps {
  currentSection: OfficeSection;
  messages: ChatMessage[];
  isTyping: boolean;
  onSendMessage: (text: string) => void;
}

export function FloatingSecretary({
  currentSection,
  messages,
  isTyping,
  onSendMessage,
}: FloatingSecretaryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showTip, setShowTip] = useState(true);
  const [input, setInput] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShowTip(true);
  }, [currentSection]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  if (currentSection === 'waiting-room') {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const tipText = SECTION_INFO[currentSection].secretaryTip;

  return (
    <div
      ref={containerRef}
      className="fixed right-5 bottom-5 z-40 flex flex-col items-start gap-2.5"
    >
      {isOpen && (
        <div className="w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96">
          <div
            style={{ backgroundColor: 'var(--vakor-primary)' }}
            className="flex items-center justify-between px-4 py-3 text-white"
          >
            <div className="flex items-center gap-2.5">
              <VoosheAvatar className="h-9 w-9" />
              <div>
                <span className="block text-xs font-bold">منشی دفتر</span>
                <span className="block text-[11px] text-white/75">
                  ووشه راهنمای سایت
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="بستن چت ووشه"
              className="rounded-lg p-1 text-white/75 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto bg-slate-50 p-3.5">
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    style={
                      !isBot
                        ? { backgroundColor: 'var(--vakor-primary)' }
                        : undefined
                    }
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-6 ${
                      isBot
                        ? 'rounded-tr-sm bg-white text-slate-800 shadow-xs'
                        : 'rounded-tl-sm text-white'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            {isTyping && (
              <p className="text-[11px] text-slate-500">
                ووشه در حال نوشتن...
              </p>
            )}
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-3 py-1.5">
            <button
              type="button"
              onClick={() => onSendMessage('اینجا چیکار می‌تونم بکنم؟')}
              className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
            >
              اینجا چیکار می‌تونم بکنم؟
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-100 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="از ووشه بپرسید..."
              className="flex-1 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:outline-none"
            />
            <button
              type="submit"
              style={{
                backgroundColor: 'var(--vakor-primary)',
                color: 'var(--vakor-accent)',
              }}
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl transition ${
                !input.trim() || isTyping ? 'opacity-50' : 'hover:opacity-90'
              }`}
            >
              <Send className="h-3.5 w-3.5 rotate-180" />
            </button>
          </form>
        </div>
      )}

      {!isOpen && showTip && (
        <div className="relative max-w-xs rounded-2xl rounded-br-sm border border-amber-300/60 bg-white px-4 py-3 text-xs leading-6 text-slate-800 shadow-lg">
          <button
            type="button"
            onClick={() => setShowTip(false)}
            aria-label="بستن راهنما"
            className="absolute top-2 left-2 rounded p-0.5 text-slate-400 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <span className="mb-0.5 block font-bold text-slate-900">ووشه:</span>
          <p className="pl-4">{tipText}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setShowTip(false);
        }}
        className="group flex items-center rounded-full bg-white p-1.5 shadow-xl ring-2 ring-slate-200 transition-all hover:pl-4 hover:ring-amber-400"
      >
        <VoosheAvatar className="h-11 w-11 ring-0 shadow-none" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold text-slate-800 opacity-0 transition-all duration-200 group-hover:mr-2 group-hover:max-w-[70px] group-hover:opacity-100">
          ووشه
        </span>
      </button>
    </div>
  );
}
