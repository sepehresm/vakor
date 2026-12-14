import { useState } from 'react';
import {
  Menu,
  X,
  Scale,
  MessageSquare,
  FilePenLine,
  FolderArchive,
  BookOpen,
  Briefcase,
  Moon,
  Sun,
  Palette,
  LogIn,
  LogOut,
  UserCircle2,
} from 'lucide-react';
import type { OfficeSection, UserProfile } from '../types/legal';
import { SECTION_INFO } from '../data/mockData';

interface NavbarAndDrawerProps {
  currentSection: OfficeSection;
  onSelectSection: (section: OfficeSection) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onToggleThemeStudio: () => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const MENU_ITEMS: {
  id: OfficeSection;
  label: string;
  icon: typeof MessageSquare;
}[] = [
  {
    id: 'waiting-room',
    label: 'اتاق انتظار',
    icon: MessageSquare,
  },
  {
    id: 'briefs',
    label: 'لایحه‌نویسی و اوراق قضایی',
    icon: FilePenLine,
  },
  {
    id: 'past-cases',
    label: 'پرونده‌های قبلی',
    icon: FolderArchive,
  },
  {
    id: 'library',
    label: 'کتابخانه',
    icon: BookOpen,
  },
];

export function NavbarAndDrawer({
  currentSection,
  onSelectSection,
  isDarkMode,
  onToggleDarkMode,
  onToggleThemeStudio,
  user,
  onOpenAuth,
  onLogout,
}: NavbarAndDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (id: OfficeSection) => {
    onSelectSection(id);
    setIsOpen(false);
  };

  return (
    <>
      <header
        style={{ backgroundColor: 'var(--vakor-primary)' }}
        className="sticky top-0 z-30 border-b border-white/10 text-white backdrop-blur"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="باز کردن منوی بخش‌های دفتر"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 transition hover:bg-white/20"
              style={{ color: 'var(--vakor-accent)' }}
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => handleSelect('waiting-room')}
              className="flex items-center gap-2.5 text-right"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20"
                style={{ color: 'var(--vakor-accent)' }}
              >
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-sm font-bold tracking-tight text-white sm:text-base">
                  دفتر وکالت واکور
                </span>
                <span className="block text-[11px] text-white/70">
                  {SECTION_INFO[currentSection].title}
                </span>
              </div>
            </button>
          </div>

          {/* دکمه‌های سمت چپ هدر: ورود/ثبت‌نام، دمو فونت/رنگ و حالت شب/روز */}
          <div className="flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSelect('your-case')}
                  className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <UserCircle2
                    className="h-4 w-4"
                    style={{ color: 'var(--vakor-accent)' }}
                  />
                  <span>{user.fullName}</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  title="خروج از حساب"
                  aria-label="خروج از حساب"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/80 transition hover:bg-white/20"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                style={{
                  backgroundColor: 'var(--vakor-accent)',
                  color: 'var(--vakor-accent-text)',
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition hover:opacity-90"
              >
                <LogIn className="h-4 w-4" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleThemeStudio}
              className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20"
            >
              <Palette
                className="h-4 w-4"
                style={{ color: 'var(--vakor-accent)' }}
              />
              <span className="hidden sm:inline">فونت و رنگ</span>
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={isDarkMode ? 'حالت روشن' : 'حالت تاریک'}
              title={isDarkMode ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-white/90" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* پس‌زمینه تیره هنگام باز بودن منوی همبرگری */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* منوی کشویی همبرگری */}
      <aside
        style={{ backgroundColor: 'var(--vakor-primary)' }}
        className={`fixed top-0 right-0 z-50 flex h-full w-72 max-w-[85vw] flex-col text-white shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
          <div className="flex items-center gap-2">
            <Scale
              className="h-5 w-5"
              style={{ color: 'var(--vakor-accent)' }}
            />
            <span className="font-bold text-white">دفتر وکالت واکور</span>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="بستن منو"
            className="rounded-lg p-1.5 text-white/75 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          {/* بخش جداشده «پرونده شما» بالای منو با خط نقطه‌چین */}
          <div className="mb-3 border-b border-dashed border-white/25 pb-3">
            <button
              type="button"
              onClick={() => handleSelect('your-case')}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-right transition ${
                currentSection === 'your-case'
                  ? 'bg-white/15 ring-1 ring-white/30'
                  : 'text-white/90 hover:bg-white/10'
              }`}
              style={
                currentSection === 'your-case'
                  ? { color: 'var(--vakor-accent)' }
                  : undefined
              }
            >
              <Briefcase className="h-5 w-5 shrink-0" />
              <span className="text-sm font-semibold">پرونده شما</span>
            </button>
          </div>

          {/* بخش‌های اصلی دفتر */}
          <div className="space-y-1.5">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-right transition ${
                    active
                      ? 'bg-white/15 ring-1 ring-white/30'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                  style={
                    active ? { color: 'var(--vakor-accent)' } : undefined
                  }
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-semibold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </aside>
    </>
  );
}
