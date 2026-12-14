import { useState } from 'react';
import {
  FilePenLine,
  FolderArchive,
  BookOpen,
  Search,
  CheckCircle2,
  X,
  ChevronRight,
  ChevronLeft,
  MessageSquareDashed,
  Send,
  Plus,
  Briefcase,
  LogIn,
} from 'lucide-react';
import type {
  LegalBook,
  LegalTipPage,
  SolvedCase,
  UserCaseItem,
  UserProfile,
} from '../types/legal';

interface YourCaseRoomProps {
  user: UserProfile | null;
  cases: UserCaseItem[];
  onOpenAuth: () => void;
  onAddCase: (title: string, category: string) => void;
  onSendCaseMessage: (caseId: string, text: string) => void;
}

/* ۱. صفحه پرونده شما (داشبورد شخصی کاربر پس از ورود) */
export function YourCaseRoom({
  user,
  cases,
  onOpenAuth,
  onAddCase,
  onSendCaseMessage,
}: YourCaseRoomProps) {
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(
    cases[0]?.id ?? null
  );
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('دعاوی مالی و چک');
  const [msgInput, setMsgInput] = useState('');

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="vakor-card flex h-[480px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="vakor-card-muted mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <MessageSquareDashed className="h-8 w-8" />
          </div>
          <h2 className="vakor-text-main text-base font-bold text-slate-800">
            برای مشاهده داشبورد پرونده‌ها وارد شوید
          </h2>
          <p className="vakor-text-sub mt-1.5 max-w-sm text-xs leading-6 text-slate-500">
            با ثبت‌نام سریع یا ورود به حساب، می‌توانید پرونده‌های خودتان را ثبت و وضعیت آن‌ها را اینجا پیگیری کنید.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            style={{
              backgroundColor: 'var(--vakor-accent)',
              color: 'var(--vakor-accent-text)',
            }}
            className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition hover:opacity-90"
          >
            <LogIn className="h-4 w-4" />
            <span>ورود / ثبت‌نام</span>
          </button>
        </div>
      </div>
    );
  }

  const activeCase = cases.find((c) => c.id === selectedCaseId) ?? cases[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddCase(newTitle.trim(), newCategory);
    setNewTitle('');
    setIsAdding(false);
  };

  const handleSendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim() || !activeCase) return;
    onSendCaseMessage(activeCase.id, msgInput.trim());
    setMsgInput('');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            style={{
              backgroundColor: 'var(--vakor-primary)',
              color: 'var(--vakor-accent)',
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl"
          >
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <h2 className="vakor-text-main text-lg font-bold text-slate-900">
              داشبورد پرونده‌های {user.fullName}
            </h2>
            <p className="vakor-text-sub text-xs text-slate-500">
              پرونده‌های ثبت‌شده شما و گفت‌وگو با وکیل
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding((prev) => !prev)}
          style={{
            backgroundColor: 'var(--vakor-accent)',
            color: 'var(--vakor-accent-text)',
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          <span>ثبت پرونده جدید</span>
        </button>
      </div>

      {isAdding && (
        <form
          onSubmit={handleCreate}
          className="vakor-card rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="عنوان پرونده (مثلاً: چک برگشتی قرارداد فروش)"
              className="vakor-card-muted rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs focus:outline-none sm:col-span-2"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="vakor-card-muted rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs focus:outline-none"
            >
              <option>دعاوی مالی و چک</option>
              <option>ملکی و اجاره‌نامه</option>
              <option>روابط کار و بیمه</option>
              <option>امور خانواده</option>
            </select>
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="rounded-xl px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-100"
            >
              انصراف
            </button>
            <button
              type="submit"
              style={{
                backgroundColor: 'var(--vakor-primary)',
                color: 'var(--vakor-accent)',
              }}
              className="cursor-pointer rounded-xl px-4 py-1.5 text-xs font-bold"
            >
              ایجاد پرونده
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        {/* لیست تیتر پرونده‌ها */}
        <div className="space-y-2.5 lg:col-span-4">
          {cases.map((c) => {
            const isSelected = activeCase?.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                className={`vakor-card w-full cursor-pointer rounded-2xl border p-4 text-right transition ${
                  isSelected
                    ? 'border-amber-400 bg-amber-50/40 ring-1 ring-amber-400/50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="vakor-text-main text-xs font-bold text-slate-900">
                    {c.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                    {c.status}
                  </span>
                </div>
                <p className="vakor-text-sub mt-1.5 text-[11px] text-slate-500">
                  {c.category} • {c.createdAt}
                </p>
              </button>
            );
          })}
        </div>

        {/* فضای گفت‌وگوی پرونده انتخاب‌شده */}
        <div className="vakor-card flex h-[430px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-8">
          {activeCase ? (
            <>
              <div className="vakor-card-muted border-b border-slate-100 bg-slate-50 px-5 py-3.5">
                <h3 className="vakor-text-main text-sm font-bold text-slate-900">
                  {activeCase.title}
                </h3>
                <p className="vakor-text-sub text-[11px] text-slate-500">
                  {activeCase.category} • وضعیت: {activeCase.status}
                </p>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {activeCase.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${
                      m.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      style={
                        m.sender === 'user'
                          ? { backgroundColor: 'var(--vakor-primary)' }
                          : undefined
                      }
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-6 ${
                        m.sender === 'user'
                          ? 'rounded-tl-sm text-white'
                          : 'vakor-card-muted rounded-tr-sm bg-slate-100 text-slate-800'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSendMsg}
                className="vakor-card-muted flex items-center gap-2 border-t border-slate-100 bg-slate-50/70 p-3"
              >
                <input
                  type="text"
                  value={msgInput}
                  onChange={(e) => setMsgInput(e.target.value)}
                  placeholder="پیام یا توضیح تکمیلی برای این پرونده بنویسید..."
                  className="vakor-card flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: 'var(--vakor-primary)',
                    color: 'var(--vakor-accent)',
                  }}
                  className={`flex h-9 cursor-pointer items-center gap-1 rounded-xl px-4 text-xs font-bold transition ${
                    !msgInput.trim() ? 'opacity-50' : 'hover:opacity-90'
                  }`}
                >
                  <span>ارسال</span>
                  <Send className="h-3.5 w-3.5 rotate-180" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-xs text-slate-400">
              یک پرونده را انتخاب کنید یا پرونده جدید بسازید
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ۲. اتاق لایحه‌نویسی */
export function BriefsRoom() {
  const [selectedType, setSelectedType] = useState('دادخواست حقوقی');
  const types = [
    'دادخواست حقوقی',
    'شکواییه کیفری',
    'اظهارنامه رسمی',
    'لایحه دفاعیه',
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="vakor-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div
            style={{
              backgroundColor: 'var(--vakor-primary)',
              color: 'var(--vakor-accent)',
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl"
          >
            <FilePenLine className="h-5 w-5" />
          </div>
          <div>
            <h2 className="vakor-text-main text-lg font-bold text-slate-900">
              اتاق لایحه‌نویسی و تنظیم اوراق قضایی
            </h2>
            <p className="vakor-text-sub text-xs text-slate-500">
              نوع برگه مورد نظر را انتخاب کنید تا ساختار اولیه آن آماده شود.
            </p>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedType(t)}
              style={
                selectedType === t
                  ? {
                      backgroundColor: 'var(--vakor-primary)',
                      color: 'var(--vakor-accent)',
                    }
                  : undefined
              }
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                selectedType === t
                  ? ''
                  : 'vakor-card-muted bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="vakor-card-muted space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <span className="vakor-text-main block text-xs font-semibold text-slate-900">
            پیش‌نمایش ساختار: {selectedType}
          </span>
          <textarea
            rows={5}
            placeholder="شرح کوتاه ماجرا را بنویسید یا از ووشه بخواهید متن را برای شما بنویسد..."
            className="vakor-card w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 focus:outline-none"
          />
          <div className="flex justify-end">
            <button
              type="button"
              style={{
                backgroundColor: 'var(--vakor-accent)',
                color: 'var(--vakor-accent-text)',
              }}
              className="rounded-xl px-5 py-2.5 text-xs font-bold transition hover:opacity-90"
            >
              آماده‌سازی پیش‌نویس
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ۳. پرونده‌های قبلی (رزومه دفتر واکور) */
export function PastCasesRoom({ cases }: { cases: SolvedCase[] }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-3">
        <div
          style={{
            backgroundColor: 'var(--vakor-primary)',
            color: 'var(--vakor-accent)',
          }}
          className="flex h-10 w-10 items-center justify-center rounded-xl"
        >
          <FolderArchive className="h-5 w-5" />
        </div>
        <div>
          <h2 className="vakor-text-main text-lg font-bold text-slate-900">
            پرونده‌های قبلی (رزومه دفتر واکور)
          </h2>
          <p className="vakor-text-sub text-xs text-slate-500">
            نمونه‌هایی از پرونده‌هایی که با موفقیت در دفتر ما بررسی و حل شده‌اند
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {cases.map((c) => (
          <div
            key={c.id}
            className="vakor-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <h3 className="vakor-text-main text-sm font-bold text-slate-900">
                  {c.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  {c.category}
                </span>
                <span className="vakor-text-sub text-[11px] text-slate-400">
                  {c.date}
                </span>
              </div>
            </div>

            <div className="grid gap-3 text-xs leading-6 sm:grid-cols-2">
              <div className="vakor-card-muted rounded-xl bg-slate-50 p-3 text-slate-600">
                <span className="vakor-text-main mb-1 block font-bold text-slate-800">
                  مسئله مطرح‌شده:
                </span>
                {c.challenge}
              </div>
              <div className="vakor-card-muted rounded-xl bg-emerald-50/70 p-3 text-emerald-950">
                <span className="vakor-text-main mb-1 block font-bold text-emerald-900">
                  نتیجه و راه‌حل:
                </span>
                {c.outcome}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ۴. کتابخانه (قفسه کتاب‌ها + جستجو با پیشنهاد + دفتر نکات قابل ورق زدن) */
export function LibraryRoom({
  books,
  tipPages,
}: {
  books: LegalBook[];
  tipPages: LegalTipPage[];
}) {
  const [query, setQuery] = useState('');
  const [openBook, setOpenBook] = useState<LegalBook | null>(null);
  const [tipIndex, setTipIndex] = useState(0);

  const suggestions = query.trim()
    ? books.flatMap((book) => {
        const matchedChapters = book.chapters.filter(
          (ch) => ch.title.includes(query) || ch.content.includes(query)
        );
        const bookMatches =
          book.title.includes(query) || book.subtitle.includes(query);

        const results: { label: string; book: LegalBook }[] = [];
        if (bookMatches) {
          results.push({ label: `کتاب: ${book.title}`, book });
        }
        matchedChapters.forEach((ch) => {
          results.push({ label: `${book.title} — ${ch.title}`, book });
        });
        return results;
      })
    : [];

  const leftPage = tipPages[tipIndex];
  const rightPage = tipPages[tipIndex + 1] ?? null;
  const isAtStart = tipIndex === 0;
  const isAtEnd = tipIndex + 2 >= tipPages.length;

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      {/* هدر و نوار جستجو با پیشنهاد */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            style={{
              backgroundColor: 'var(--vakor-primary)',
              color: 'var(--vakor-accent)',
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl"
          >
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="vakor-text-main text-lg font-bold text-slate-900">
              کتابخانه قوانین و نکات حقوقی
            </h2>
            <p className="vakor-text-sub text-xs text-slate-500">
              روی هر کتاب کلیک کنید تا باز شود، یا دفتر نکات پایین قفسه را ورق بزنید
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="absolute top-3 right-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در قوانین و کتاب‌ها (مثلاً: چک، بیمه، اصل ۳۵)..."
            className="vakor-card w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-9 pl-3 text-xs shadow-xs focus:outline-none"
          />

          {suggestions.length > 0 && (
            <div className="vakor-card absolute top-full right-0 left-0 z-20 mt-1.5 max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
              <span className="vakor-text-sub block px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                پیشنهادهای مرتبط:
              </span>
              {suggestions.map((item, idx) => (
                <button
                  key={`${item.book.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    setOpenBook(item.book);
                    setQuery('');
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-right text-xs hover:bg-emerald-50 hover:text-emerald-900"
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* قفسه بالای کتابخانه: کتاب‌های حقوقی */}
      <section className="rounded-3xl border-4 border-[#5c3d28] bg-[#3d281a] p-6 shadow-xl">
        <div className="mb-3 flex items-center justify-between text-xs text-amber-200/80">
          <span>قفسه کتاب‌های قانونی</span>
          <span>برای باز کردن، روی کتاب کلیک کنید</span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {books.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => setOpenBook(book)}
              className={`group relative flex h-52 flex-col justify-between rounded-r-md rounded-l-xl border-r-4 p-4 text-right shadow-lg transition hover:-translate-y-1.5 ${book.spineColor} ${book.accentColor}`}
            >
              <div className="border-b border-white/15 pb-2">
                <span className="block text-[10px] opacity-75">مجموعه قوانین</span>
                <h3 className="mt-1 text-base font-bold text-white">
                  {book.title}
                </h3>
              </div>

              <p className="text-xs leading-5 text-white/80">
                {book.subtitle}
              </p>

              <span className="inline-block text-[11px] font-semibold text-amber-300 group-hover:underline">
                باز کردن کتاب ←
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 h-3.5 rounded-full bg-gradient-to-b from-[#7a5236] to-[#4a301e] shadow-inner" />

        {/* قفسه پایین: دفتر باز و قابل ورق زدن نکات قانونی */}
        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between text-xs text-amber-200/80">
            <span>دفترچه نکات حقوقی کاربردی</span>
            <span>
              صفحه {tipIndex + 1} از {tipPages.length}
            </span>
          </div>

          <div className="rounded-2xl border-2 border-[#c2a87d] bg-[#fdfaf3] p-5 text-slate-900 shadow-2xl sm:p-6">
            <div className="grid gap-6 md:grid-cols-2 md:divide-x md:divide-x-reverse md:divide-amber-900/15">
              <div className="flex min-h-[190px] flex-col justify-between md:pl-6">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      {leftPage.tag}
                    </span>
                    <span className="text-xs text-slate-400">
                      صفحه {leftPage.pageNumber}
                    </span>
                  </div>
                  <h4 className="mb-2 text-base font-bold text-slate-900">
                    {leftPage.title}
                  </h4>
                  <p className="text-sm leading-8 text-slate-700">
                    {leftPage.content}
                  </p>
                </div>
              </div>

              <div className="flex min-h-[190px] flex-col justify-between border-t border-amber-900/15 pt-4 md:border-t-0 md:pr-6 md:pt-0">
                {rightPage ? (
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                        {rightPage.tag}
                      </span>
                      <span className="text-xs text-slate-400">
                        صفحه {rightPage.pageNumber}
                      </span>
                    </div>
                    <h4 className="mb-2 text-base font-bold text-slate-900">
                      {rightPage.title}
                    </h4>
                    <p className="text-sm leading-8 text-slate-700">
                      {rightPage.content}
                    </p>
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">
                    پایان دفترچه نکات فعلی
                  </div>
                )}
              </div>
            </div>

            {/* دکمه‌های ورق زدن: بدون غیرفعال کردن نشانگر موس، فقط در انتها کمرنگ و بدون عملکرد */}
            <div className="mt-6 flex items-center justify-between border-t border-amber-900/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  if (!isAtStart) {
                    setTipIndex((i) => Math.max(0, i - 2));
                  }
                }}
                className={`flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition ${
                  isAtStart ? 'opacity-40' : 'hover:bg-slate-50'
                }`}
              >
                <ChevronRight className="h-4 w-4" />
                <span>ورق به صفحه قبل</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!isAtEnd) {
                    setTipIndex((i) => i + 2);
                  }
                }}
                style={{
                  backgroundColor: 'var(--vakor-primary)',
                  color: 'var(--vakor-accent)',
                }}
                className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  isAtEnd ? 'opacity-40' : 'hover:opacity-90'
                }`}
              >
                <span>ورق به صفحه بعد</span>
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {openBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setOpenBook(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#fdfaf3] p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between border-b border-amber-900/15 pb-4">
              <div>
                <h3 className="text-xl font-bold text-emerald-950">
                  {openBook.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {openBook.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenBook(null)}
                aria-label="بستن کتاب"
                className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-200/70"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {openBook.chapters.map((ch) => (
                <div
                  key={ch.title}
                  className="rounded-2xl border border-amber-900/10 bg-white p-4 shadow-xs"
                >
                  <h4 className="mb-1.5 text-sm font-bold text-emerald-900">
                    {ch.title}
                  </h4>
                  <p className="text-sm leading-7 text-slate-700">
                    {ch.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
