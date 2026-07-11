import { BookOpen, HelpCircle, Layers, ListCollapse } from 'lucide-react';

interface HeaderProps {
  activeTab: 'slides' | 'feed' | 'wordbyword' | 'quiz';
  setActiveTab: (tab: 'slides' | 'feed' | 'wordbyword' | 'quiz') => void;
  onOpenSidebar: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenSidebar }: HeaderProps) {
  return (
    <header className="w-full flex flex-col items-center gap-4 bg-white/60 dark:bg-slate-900/60 border-b border-stone-200/50 dark:border-slate-800/50 backdrop-blur-lg px-4 py-5 md:px-8 shadow-sm">
      <div className="w-full max-w-5xl flex items-center justify-between">
        {/* Menu Toggle / Index Drawer button */}
        <button
          onClick={onOpenSidebar}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-stone-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 bg-stone-100/80 dark:bg-slate-800/80 rounded-xl text-xs font-semibold font-sans hover:scale-102 active:scale-98 transition-all cursor-pointer"
          id="toggle-index-sidebar"
        >
          <ListCollapse className="w-4 h-4 text-amber-600 dark:text-amber-500" />
          <span className="font-urdu text-xs">نماز انڈیکس</span>
        </button>

        {/* Title / Spiritual Logo */}
        <div className="text-center flex flex-col items-center select-none mx-2">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-stone-900 dark:text-amber-200 tracking-tight flex items-center gap-2">
            <span className="text-amber-600 dark:text-amber-500 font-urdu font-bold">نماز کا ترجمہ</span>
          </h1>
          <p className="hidden md:block text-[10px] md:text-xs font-sans text-stone-500 dark:text-slate-400 font-medium tracking-wide mt-1 uppercase">
            Interactive Urdu Translation & Memorization Guide
          </p>
        </div>

        {/* Small subtle indicator */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 dark:bg-amber-400/5 border border-amber-500/20 rounded-full">
          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] text-amber-800 dark:text-amber-300 font-sans font-bold uppercase tracking-wider">
            صدقہ جاریہ (Sadaqah Jariyah)
          </span>
        </div>
      </div>

      {/* Main Mode Navigation Tabs */}
      <div className="w-full max-w-xl bg-stone-100/80 dark:bg-slate-950/40 p-1.5 rounded-2xl border border-stone-200/40 dark:border-slate-800/40 flex justify-between gap-1.5 font-sans shadow-inner">
        <button
          onClick={() => setActiveTab('slides')}
          className={`flex-1 flex flex-col md:flex-row items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
            activeTab === 'slides'
              ? 'bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-400 border border-stone-200/50 dark:border-slate-700 shadow-sm font-bold scale-[1.02]'
              : 'text-stone-500 dark:text-slate-400 hover:text-stone-800 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-slate-800/40'
          }`}
          id="tab-slides"
        >
          <Layers className="w-4 h-4 text-amber-500" />
          <span className="font-urdu text-[13px]">سلائیڈ شو</span>
          <span className="text-[9px] opacity-75 font-normal md:ml-0.5">(Slideshow)</span>
        </button>

        <button
          onClick={() => setActiveTab('wordbyword')}
          className={`flex-1 flex flex-col md:flex-row items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
            activeTab === 'wordbyword'
              ? 'bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-400 border border-stone-200/50 dark:border-slate-700 shadow-sm font-bold scale-[1.02]'
              : 'text-stone-500 dark:text-slate-400 hover:text-stone-800 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-slate-800/40'
          }`}
          id="tab-wordbyword"
        >
          <BookOpen className="w-4 h-4 text-emerald-500" />
          <span className="font-urdu text-[13px]">لفظ بہ لفظ</span>
          <span className="text-[9px] opacity-75 font-normal md:ml-0.5">(Word-by-Word)</span>
        </button>

        <button
          onClick={() => setActiveTab('feed')}
          className={`flex-1 flex flex-col md:flex-row items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
            activeTab === 'feed'
              ? 'bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-400 border border-stone-200/50 dark:border-slate-700 shadow-sm font-bold scale-[1.02]'
              : 'text-stone-500 dark:text-slate-400 hover:text-stone-800 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-slate-800/40'
          }`}
          id="tab-feed"
        >
          <BookOpen className="w-4 h-4 text-blue-500" />
          <span className="font-urdu text-[13px]">مکمل لسٹ</span>
          <span className="text-[9px] opacity-75 font-normal md:ml-0.5">(Full Feed)</span>
        </button>

        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 flex flex-col md:flex-row items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
            activeTab === 'quiz'
              ? 'bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-400 border border-stone-200/50 dark:border-slate-700 shadow-sm font-bold scale-[1.02]'
              : 'text-stone-500 dark:text-slate-400 hover:text-stone-800 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-slate-800/40'
          }`}
          id="tab-quiz"
        >
          <HelpCircle className="w-4 h-4 text-purple-500" />
          <span className="font-urdu text-[13px]">ٹیسٹ / کوئز</span>
          <span className="text-[9px] opacity-75 font-normal md:ml-0.5">(Quiz Test)</span>
        </button>
      </div>
    </header>
  );
}
