import { Theme } from '../types';
import { THEMES } from '../data';
import { Palette, Check } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export default function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div className="flex flex-col gap-2 bg-white/40 dark:bg-slate-900/40 p-4 rounded-2xl border border-stone-200/50 dark:border-slate-800/50 backdrop-blur-md shadow-sm">
      <div className="flex items-center gap-2 mb-1">
        <Palette className="w-4 h-4 text-amber-600 dark:text-amber-400" />
        <span className="text-xs font-semibold tracking-wide text-stone-600 dark:text-slate-300 font-sans">
          تھیم منتخب کریں (Select Theme)
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {THEMES.map((theme) => {
          const isSelected = theme.id === currentTheme.id;
          return (
            <button
              key={theme.id}
              onClick={() => onThemeChange(theme)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200 font-semibold shadow-sm'
                  : 'border-stone-200 dark:border-slate-800 bg-white/70 dark:bg-slate-800/70 text-stone-600 dark:text-slate-300 hover:border-amber-300 dark:hover:border-amber-700 hover:bg-stone-50 dark:hover:bg-slate-800'
              }`}
              id={`theme-btn-${theme.id}`}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full border border-stone-300/50 flex items-center justify-center`}
                style={{
                  background:
                    theme.id === 'sand-grid'
                      ? 'linear-gradient(135deg, #FFF7ED, #FFEEDC)'
                      : theme.id === 'serene-emerald'
                      ? 'linear-gradient(135deg, #F0FDF4, #DCFCE7)'
                      : theme.id === 'midnight-slate'
                      ? 'linear-gradient(135deg, #0F172A, #1E293B)'
                      : '#FAFAF9',
                }}
              >
                {isSelected && (
                  <Check
                    className={`w-2 h-2 ${
                      theme.id === 'midnight-slate' ? 'text-amber-400' : 'text-amber-700'
                    }`}
                  />
                )}
              </span>
              <span className="font-sans font-medium">{theme.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
