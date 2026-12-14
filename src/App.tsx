import { useState, useEffect } from 'react';
import { NavbarAndDrawer } from './components/NavbarAndDrawer';
import { WaitingRoomHero } from './components/WaitingRoomHero';
import {
  BriefsRoom,
  LibraryRoom,
  PastCasesRoom,
  YourCaseRoom,
} from './components/OfficeRooms';
import { FloatingSecretary } from './components/FloatingSecretary';
import { ThemeStudioModal } from './components/ThemeStudioModal';
import { AuthModal } from './components/AuthModal';
import {
  INITIAL_CASE_SUMMARY,
  INITIAL_MESSAGES,
  MOCK_LEGAL_BOOKS,
  MOCK_SOLVED_CASES,
  MOCK_TIP_PAGES,
  generateBotReply,
} from './data/mockData';
import { COLOR_PALETTES, FONT_PRESETS } from './data/themePresets';
import type {
  CaseSummary,
  ChatMessage,
  OfficeSection,
  UserCaseItem,
  UserProfile,
} from './types/legal';

const DEFAULT_USER_CASES: UserCaseItem[] = [
  {
    id: 'uc1',
    title: 'بررسی اولیه درخواست مشاوره حقوقی',
    category: 'پرونده جدید',
    status: 'در حال بررسی',
    createdAt: 'امروز',
    messages: [
      {
        id: 'uc1-m1',
        sender: 'bot',
        text: 'سلام! پرونده شما در داشبورد ثبت شد. هر زمان وکیل پرونده تایید شود، گفت‌وگوی مستقیم با ایشان در همین صفحه فعال خواهد شد.',
        timestamp: 'الان',
      },
    ],
  },
];

export function App() {
  const [currentSection, setCurrentSection] =
    useState<OfficeSection>('waiting-room');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [summary, setSummary] = useState<CaseSummary>(INITIAL_CASE_SUMMARY);
  const [isTyping, setIsTyping] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isThemeStudioOpen, setIsThemeStudioOpen] = useState(false);
  const [selectedFontId, setSelectedFontId] = useState('vazirmatn');
  const [selectedPaletteId, setSelectedPaletteId] = useState('vakor-default');

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('vakor_user');
      return saved ? (JSON.parse(saved) as UserProfile) : null;
    } catch {
      return null;
    }
  });
  const [userCases, setUserCases] =
    useState<UserCaseItem[]>(DEFAULT_USER_CASES);

  // اعمال زنده فونت و پلت رنگی روی متغیرهای CSS کل سایت
  useEffect(() => {
    const font =
      FONT_PRESETS.find((f) => f.id === selectedFontId) ?? FONT_PRESETS[0];
    const palette =
      COLOR_PALETTES.find((p) => p.id === selectedPaletteId) ??
      COLOR_PALETTES[0];

    const root = document.documentElement;
    root.style.setProperty('--vakor-font', font.fontFamily);
    root.style.setProperty('--vakor-primary', palette.primary);
    root.style.setProperty('--vakor-primary-soft', palette.primarySoft);
    root.style.setProperty('--vakor-accent', palette.accent);
    root.style.setProperty('--vakor-accent-text', palette.accentText);
  }, [selectedFontId, selectedPaletteId]);

  const userTurnCount = messages.filter((m) => m.sender === 'user').length;

  const handleSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'الان',
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const nextTurn = userTurnCount + 1;
    setTimeout(() => {
      const { reply, updatedSummary } = generateBotReply(
        text,
        nextTurn,
        summary,
        currentSection
      );
      setMessages((prev) => [...prev, reply]);
      setSummary(updatedSummary);
      setIsTyping(false);
    }, 550);
  };

  const handleAuthSuccess = (loggedUser: UserProfile) => {
    setUser(loggedUser);
    try {
      localStorage.setItem('vakor_user', JSON.stringify(loggedUser));
    } catch {
      // ignore storage errors
    }
    setIsAuthOpen(false);
    setCurrentSection('your-case');
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('vakor_user');
    } catch {
      // ignore
    }
  };

  const handleAddUserCase = (title: string, category: string) => {
    const newCase: UserCaseItem = {
      id: `uc-${Date.now()}`,
      title,
      category,
      status: 'در حال بررسی',
      createdAt: 'الان',
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: 'bot',
          text: `پرونده «${title}» ثبت شد. تیم حقوقی واکور در حال بررسی و انتخاب وکیل مناسب است.`,
          timestamp: 'الان',
        },
      ],
    };
    setUserCases((prev) => [newCase, ...prev]);
  };

  const handleSendCaseMessage = (caseId: string, text: string) => {
    setUserCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `u-${Date.now()}`,
                  sender: 'user',
                  text,
                  timestamp: 'الان',
                },
              ],
            }
          : c
      )
    );
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDarkMode ? 'vakor-dark' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <NavbarAndDrawer
        currentSection={currentSection}
        onSelectSection={setCurrentSection}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((d) => !d)}
        onToggleThemeStudio={() => setIsThemeStudioOpen((o) => !o)}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      <ThemeStudioModal
        isOpen={isThemeStudioOpen}
        onClose={() => setIsThemeStudioOpen(false)}
        selectedFontId={selectedFontId}
        selectedPaletteId={selectedPaletteId}
        onSelectFont={setSelectedFontId}
        onSelectPalette={setSelectedPaletteId}
        onReset={() => {
          setSelectedFontId('vazirmatn');
          setSelectedPaletteId('vakor-default');
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      <main>
        {currentSection === 'waiting-room' && (
          <WaitingRoomHero
            messages={messages}
            summary={summary}
            isTyping={isTyping}
            onSendMessage={handleSendMessage}
          />
        )}

        {currentSection === 'your-case' && (
          <YourCaseRoom
            user={user}
            cases={userCases}
            onOpenAuth={() => setIsAuthOpen(true)}
            onAddCase={handleAddUserCase}
            onSendCaseMessage={handleSendCaseMessage}
          />
        )}

        {currentSection === 'briefs' && <BriefsRoom />}

        {currentSection === 'past-cases' && (
          <PastCasesRoom cases={MOCK_SOLVED_CASES} />
        )}

        {currentSection === 'library' && (
          <LibraryRoom books={MOCK_LEGAL_BOOKS} tipPages={MOCK_TIP_PAGES} />
        )}
      </main>

      <FloatingSecretary
        currentSection={currentSection}
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

export default App;
