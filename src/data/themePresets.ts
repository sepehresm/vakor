export interface FontPreset {
  id: string;
  name: string;
  tag: string;
  fontFamily: string;
}

export interface ColorPalette {
  id: string;
  name: string;
  primary: string;
  primarySoft: string;
  accent: string;
  accentText: string;
  extraSwatch?: string;
}

export const FONT_PRESETS: FontPreset[] = [
  {
    id: 'vazirmatn',
    name: 'وزیرمتن',
    tag: 'فعلی — مدرن و استاندارد وب',
    fontFamily: "'Vazirmatn', system-ui, sans-serif",
  },
  {
    id: 'noto-naskh',
    name: 'نوتو نسخ',
    tag: 'کتابی و رسمی (مناسب متون حقوقی)',
    fontFamily: "'Noto Naskh Arabic', serif",
  },
  {
    id: 'noto-sans',
    name: 'نوتو سنس',
    tag: 'اداری، تمیز و خوانا',
    fontFamily: "'Noto Sans Arabic', sans-serif",
  },
  {
    id: 'amiri',
    name: 'امیری',
    tag: 'کلاسیک و سنتی (حس کتاب قانون)',
    fontFamily: "'Amiri', serif",
  },
  {
    id: 'readex',
    name: 'ریدکس پرو',
    tag: 'نرم، صمیمی و استارتاپی',
    fontFamily: "'Readex Pro', sans-serif",
  },
  {
    id: 'rubik',
    name: 'روبیک',
    tag: 'هندسی و امروزی',
    fontFamily: "'Rubik', sans-serif",
  },
  {
    id: 'kalameh',
    name: 'کلمه',
    tag: 'تیترهای قوی و مدرن فارسی',
    fontFamily: "'Kalameh', 'Vazirmatn', sans-serif",
  },
];

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'vakor-default',
    name: 'سبز یشمی و طلایی (فعلی)',
    primary: '#0f2922',
    primarySoft: '#164236',
    accent: '#fbbf24',
    accentText: '#0f2922',
  },
  {
    id: 'navy-gold',
    name: 'سرمه‌ای دادگاهی و طلایی',
    primary: '#0f172a',
    primarySoft: '#1e293b',
    accent: '#eab308',
    accentText: '#0f172a',
  },
  {
    id: 'burgundy-cream',
    name: 'زرشکی کلاسیک و کهربایی',
    primary: '#3f121e',
    primarySoft: '#5c1d2e',
    accent: '#f59e0b',
    accentText: '#2b0b13',
  },
  {
    id: 'charcoal-teal',
    name: 'ذغالی مینیمال و فیروزه‌ای',
    primary: '#18181b',
    primarySoft: '#27272a',
    accent: '#2dd4bf',
    accentText: '#09090b',
  },
  {
    id: 'royal-sky',
    name: 'آبی رویال و آبی روشن',
    primary: '#172554',
    primarySoft: '#1e3a8a',
    accent: '#38bdf8',
    accentText: '#082f49',
  },
  {
    id: 'black-gold',
    name: 'مشکی و طلایی',
    primary: '#0a0a0a',
    primarySoft: '#18181b',
    accent: '#eab308',
    accentText: '#0a0a0a',
  },
  {
    id: 'darbari-navy-gold',
    name: 'سبز درباری، سرمه‌ای و طلایی',
    primary: '#004741',
    primarySoft: '#0f172a',
    accent: '#eab308',
    accentText: '#0f172a',
    extraSwatch: '#0f172a',
  },
];
