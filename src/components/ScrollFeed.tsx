import { SLIDES } from '../data';
import { Theme, Slide } from '../types';
import { Download, Share2, Volume2, CheckCircle2 } from 'lucide-react';
import { downloadSlideCard, speakArabic } from '../utils';
import { useState } from 'react';

interface ScrollFeedProps {
  theme: Theme;
  completedSlides: string[];
  onComplete: (slideId: string) => void;
}

export default function ScrollFeed({ theme, completedSlides, onComplete }: ScrollFeedProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleSpeak = (slide: Slide) => {
    if (!slide.arabic) return;
    if (playingId === slide.id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
    } else {
      setPlayingId(slide.id);
      speakArabic(slide.arabic, () => {
        setPlayingId(null);
      }, 0.85);
    }
  };

  const handleShare = (slide: Slide) => {
    const arabicText = slide.arabic ? `🕌 *${slide.arabic}*\n\n` : '';
    const shareText = `*${slide.urduTitle || slide.stepName}*\n\n${arabicText}✍️ *ترجمہ:*\n${slide.urdu}\n\n💡 *اس ایپ کو اپنے پاس محفوظ کریں اور شیئر کریں:*\n${window.location.href}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="w-full max-w-2xl flex flex-col gap-10 py-6">
      <div className="text-center font-sans max-w-md mx-auto mb-2">
        <h3 className="text-sm font-bold text-stone-700 dark:text-slate-300 uppercase tracking-widest">
          مکمل اسکرول موڈ (Scroll View)
        </h3>
        <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
          نماز کی تمام دعائیں اور ان کے تراجم ایک ہی ورق پر ترتیب وار پڑھیں
        </p>
      </div>

      {SLIDES.map((slide, index) => {
        const isCompleted = completedSlides.includes(slide.id);

        return (
          <div
            key={slide.id}
            className="relative w-full min-h-[360px] sm:min-h-[420px] md:min-h-0 md:aspect-[4/3] lg:aspect-square flex flex-col justify-between p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-lg border overflow-hidden transition-all duration-300 hover:shadow-xl"
            style={{
              background:
                theme.id === 'sand-grid'
                  ? 'linear-gradient(135deg, #FFF7ED, #FFEEDC)'
                  : theme.id === 'serene-emerald'
                  ? 'linear-gradient(135deg, #F0FDF4, #DCFCE7)'
                  : theme.id === 'midnight-slate'
                  ? 'linear-gradient(135deg, #0F172A, #1E293B)'
                  : '#FAFAF9',
              borderColor: theme.id === 'midnight-slate' ? '#334155' : '#FED7AA',
            }}
            id={`scroll-feed-card-${slide.id}`}
          >
            {/* Render Grid Overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(to right, ${theme.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${theme.gridColor} 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}
            />

            {/* Elegant Double Borders */}
            <div
              className="absolute inset-2.5 sm:inset-4 border pointer-events-none transition-all duration-500"
              style={{
                borderColor: theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706',
                borderWidth: '2px',
              }}
            />
            <div
              className="absolute inset-3.5 sm:inset-5 border opacity-30 pointer-events-none transition-all duration-500"
              style={{
                borderColor: theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706',
                borderWidth: '1px',
              }}
            />

            {/* Elegant Corner brackets */}
            <div className="absolute top-2.5 left-2.5 w-4 h-4 sm:top-4 sm:left-4 sm:w-5 sm:h-5 border-t-3 border-l-3 transition-colors duration-500" style={{ borderColor: theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706' }} />
            <div className="absolute top-2.5 right-2.5 w-4 h-4 sm:top-4 sm:right-4 sm:w-5 sm:h-5 border-t-3 border-r-3 transition-colors duration-500" style={{ borderColor: theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706' }} />
            <div className="absolute bottom-2.5 left-2.5 w-4 h-4 sm:bottom-4 sm:left-4 sm:w-5 sm:h-5 border-b-3 border-l-3 transition-colors duration-500" style={{ borderColor: theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706' }} />
            <div className="absolute bottom-2.5 right-2.5 w-4 h-4 sm:bottom-4 sm:right-4 sm:w-5 sm:h-5 border-b-3 border-r-3 transition-colors duration-500" style={{ borderColor: theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706' }} />

            {/* Header / Title */}
            <div className="relative z-10 w-full flex items-center justify-between">
              <span className="text-[10px] font-sans font-bold text-stone-400 dark:text-slate-500">
                مرحلہ {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className="font-urdu text-base sm:text-lg md:text-xl font-bold text-center flex-1 mx-2"
                style={{ color: theme.id === 'midnight-slate' ? '#FBBF24' : '#B45309' }}
              >
                {slide.urduTitle || slide.stepName}
              </span>
              <button
                onClick={() => onComplete(slide.id)}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                    : 'bg-white/60 dark:bg-slate-800/60 border-stone-200 dark:border-slate-800 text-stone-400 dark:text-slate-500 hover:border-emerald-300 hover:text-emerald-600'
                }`}
                title="مکمل مارک کریں"
              >
                <CheckCircle2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
            </div>

            {/* Core Content */}
            <div className="relative z-10 w-full flex-1 flex flex-col justify-center items-center py-3 sm:py-4 text-center">
              {slide.arabic && (
                <p
                  className="font-arabic text-xl sm:text-2xl md:text-3xl leading-relaxed text-center font-bold px-2"
                  style={{
                    color: theme.id === 'midnight-slate' ? '#FDE047' : '#1C1917',
                  }}
                >
                  {slide.arabic}
                </p>
              )}
              <p
                className="font-urdu text-sm sm:text-base md:text-lg leading-normal text-center mt-3 sm:mt-4 max-w-lg"
                style={{
                  color: theme.id === 'midnight-slate' ? '#E2E8F0' : '#292524',
                }}
              >
                {slide.urdu}
              </p>
            </div>

            {/* Quick action bar */}
            <div className="relative z-10 w-full flex items-center justify-between mt-auto">
              {/* Left utilities */}
              <div className="flex items-center gap-1.5">
                {slide.arabic && (
                  <button
                    onClick={() => handleSpeak(slide)}
                    className={`p-2 rounded-lg border transition-all cursor-pointer ${
                      playingId === slide.id
                        ? 'bg-amber-600 border-amber-600 text-white animate-pulse'
                        : 'bg-white/60 dark:bg-slate-800/60 border-stone-200 dark:border-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-700'
                    }`}
                    title="تلفظ سنیں"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => downloadSlideCard(slide, theme)}
                  className="p-2 bg-white/60 dark:bg-slate-800/60 border border-stone-200 dark:border-slate-800 text-stone-700 dark:text-slate-300 rounded-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  title="کارڈ ڈاؤنلوڈ کریں"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleShare(slide)}
                  className="p-2 bg-emerald-600 text-white rounded-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  title="واٹس ایپ پر شیئر کریں"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Progress counter */}
              <span className="text-[10px] font-mono tracking-wide text-stone-400 dark:text-slate-500 font-bold uppercase">
                {slide.order} / 16
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
