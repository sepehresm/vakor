import { Palette, Type, RotateCcw, X, Check } from 'lucide-react';
import { COLOR_PALETTES, FONT_PRESETS } from '../data/themePresets';

interface ThemeStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFontId: string;
  selectedPaletteId: string;
  onSelectFont: (id: string) => void;
  onSelectPalette: (id: string) => void;
  onReset: () => void;
}

export function ThemeStudioModal({
  isOpen,
  onClose,
  selectedFontId,
  selectedPaletteId,
  onSelectFont,
  onSelectPalette,
  onReset,
}: ThemeStudioModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed top-16 left-4 z-50 w-80 max-w-[92vw] overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl sm:w-96">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-emerald-800" />
          <span className="text-xs font-bold text-slate-900">
            دمو زنده فونت و رنگ‌بندی
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onReset}
            title="بازگشت به حالت فعلی"
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-200/70"
          >
            <RotateCcw className="h-3 w-3" />
            <span>پیش‌فرض</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنل دمو"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-200/70"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="max-h-[75vh] space-y-5 overflow-y-auto p-4">
        {/* انتخاب فونت */}
        <div>
          <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Type className="h-3.5 w-3.5 text-emerald-700" />
            <span>انتخاب فونت (با کلیک روی هرکدام کل سایت عوض می‌شود)</span>
          </h3>
          <div className="space-y-1.5">
            {FONT_PRESETS.map((font) => {
              const active = selectedFontId === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => onSelectFont(font.id)}
                  style={{ fontFamily: font.fontFamily }}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-right transition ${
                    active
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span className="block text-sm font-bold">{font.name}</span>
                    <span className="block text-[11px] text-slate-500">
                      {font.tag}
                    </span>
                  </div>
                  {active && <Check className="h-4 w-4 text-emerald-700" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* انتخاب پلت رنگی */}
        <div>
          <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Palette className="h-3.5 w-3.5 text-emerald-700" />
            <span>انتخاب پلت رنگی</span>
          </h3>
          <div className="space-y-1.5">
            {COLOR_PALETTES.map((palette) => {
              const active = selectedPaletteId === palette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => onSelectPalette(palette.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-right transition ${
                    active
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center -space-x-1 space-x-reverse">
                      <span
                        className="h-5 w-5 rounded-full ring-2 ring-white"
                        style={{ backgroundColor: palette.primary }}
                      />
                      {palette.extraSwatch && (
                        <span
                          className="h-5 w-5 rounded-full ring-2 ring-white"
                          style={{ backgroundColor: palette.extraSwatch }}
                        />
                      )}
                      <span
                        className="h-5 w-5 rounded-full ring-2 ring-white"
                        style={{ backgroundColor: palette.accent }}
                      />
                    </div>
                    <span className="text-xs font-semibold">{palette.name}</span>
                  </div>
                  {active && <Check className="h-4 w-4 text-emerald-700" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
