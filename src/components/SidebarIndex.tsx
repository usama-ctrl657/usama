import { Slide } from '../types';
import { SLIDES } from '../data';
import { X, CheckCircle2, Bookmark, Heart } from 'lucide-react';

interface SidebarIndexProps {
  isOpen: boolean;
  onClose: () => void;
  currentSlideId: string;
  onSelectSlide: (slideId: string) => void;
  completedSlides: string[];
}

export default function SidebarIndex({
  isOpen,
  onClose,
  currentSlideId,
  onSelectSlide,
  completedSlides,
}: SidebarIndexProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      {/* Overlay Backdrop */}
      <div
        className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div className="relative flex flex-col w-full max-w-sm h-full bg-white dark:bg-slate-900 border-r border-stone-200 dark:border-slate-800 shadow-2xl z-10 transition-transform animate-slide-in">
        {/* Header Section */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-amber-200 font-serif flex items-center gap-2">
              <span className="font-urdu text-xl font-bold text-amber-700 dark:text-amber-500">نماز انڈیکس</span>
              <span className="text-[10px] text-stone-400 font-sans tracking-widest uppercase">(Prayer Index)</span>
            </h2>
            <p className="text-xs text-stone-500 dark:text-slate-400 font-sans mt-0.5">
              نماز کے تمام حصوں پر مشتمل فہرست
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 dark:text-slate-500 hover:text-stone-700 dark:hover:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            id="close-sidebar-index"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Progress list */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1.5 scrollbar-thin scrollbar-thumb-stone-200 dark:scrollbar-thumb-slate-800">
          {SLIDES.map((slide, index) => {
            const isSelected = slide.id === currentSlideId;
            const isCompleted = completedSlides.includes(slide.id);

            return (
              <button
                key={slide.id}
                onClick={() => {
                  onSelectSlide(slide.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-right transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-amber-400/80 bg-amber-50/70 dark:bg-amber-950/20 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                    : 'border-stone-100 dark:border-slate-800/50 hover:border-amber-200 dark:hover:border-amber-900 hover:bg-stone-50 dark:hover:bg-slate-800/40 text-stone-700 dark:text-slate-300'
                }`}
                id={`sidebar-slide-btn-${slide.id}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-sans font-bold text-stone-400 dark:text-slate-500 min-w-[18px]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 fill-emerald-50" />
                  ) : (
                    <div className="w-4.5 h-4.5 rounded-full border border-stone-300 dark:border-slate-700 flex items-center justify-center text-[10px] font-sans font-bold text-stone-400" />
                  )}
                </div>

                <div className="flex flex-col items-end pr-1 text-right">
                  <span className="font-urdu text-[15px] leading-tight font-medium">
                    {slide.urduTitle || slide.stepName}
                  </span>
                  <span className="text-[10px] font-sans font-medium text-stone-400 dark:text-slate-500 mt-0.5">
                    {slide.arabic ? 'عربی اور ترجمہ' : 'صرف اردو ترجمہ'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer/Sponsor Section */}
        <div className="p-4 bg-stone-50 dark:bg-slate-950 border-t border-stone-200 dark:border-slate-800 text-center text-[11px] text-stone-500 dark:text-slate-400 font-sans flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1 text-rose-500 font-semibold">
            <Heart className="w-3.5 h-3.5 fill-rose-500" />
            <span>نیکی کو شیئر کریں</span>
          </div>
          <p className="leading-relaxed px-4">
            یہ ایک صدقہ جاریہ ایپلیکیشن ہے۔ آگے شیئر کریں اور ثوابِ دارین حاصل کریں۔
          </p>
        </div>
      </div>
    </div>
  );
}
