import React, { useState, useEffect, useRef } from 'react';
import { Slide, Theme } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle,
  Share2,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import { downloadSlideCard, speakArabic, stopSpeaking } from '../utils';

interface SlideViewerProps {
  slide: Slide;
  theme: Theme;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onComplete: (slideId: string) => void;
  isCompleted: boolean;
}

export default function SlideViewer({
  slide,
  theme,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  onComplete,
  isCompleted,
}: SlideViewerProps) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [speechSpeed, setSpeechSpeed] = useState<number>(0.85);
  const [showUrdu, setShowUrdu] = useState(true);
  const [showArabic, setShowArabic] = useState(true);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [autoplayDelay, setAutoplayDelay] = useState(7); // seconds
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [isInterlinear, setIsInterlinear] = useState(false);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Stop audio on slide change
  useEffect(() => {
    stopSpeaking();
    setIsPlayingAudio(false);
    setActiveWordIndex(null);
  }, [slide.id]);

  // Handle Autoplay timer
  useEffect(() => {
    if (isAutoplay && hasNext) {
      autoplayTimerRef.current = setTimeout(() => {
        onNext();
      }, autoplayDelay * 1000);
    }

    return () => {
      if (autoplayTimerRef.current) {
        clearTimeout(autoplayTimerRef.current);
      }
    };
  }, [isAutoplay, slide.id, autoplayDelay, hasNext]);

  // Audio recitation toggle
  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      stopSpeaking();
      setIsPlayingAudio(false);
    } else {
      if (!slide.arabic) return;
      setIsPlayingAudio(true);
      speakArabic(
        slide.arabic,
        () => {
          setIsPlayingAudio(false);
        },
        speechSpeed
      );
    }
  };

  // Autoplay toggle
  const handleToggleAutoplay = () => {
    setIsAutoplay(!isAutoplay);
  };

  // WhatsApp Share text helper
  const handleWhatsAppShare = () => {
    const arabicText = slide.arabic ? `🕌 *${slide.arabic}*\n\n` : '';
    const shareText = `*${slide.urduTitle || slide.stepName}*\n\n${arabicText}✍️ *ترجمہ:*\n${slide.urdu}\n\n📖 *وضاحت:*\n${slide.explanation || ''}\n\n💡 *اس ایپ کو اپنے پاس محفوظ کریں اور شیئر کریں:*\n${window.location.href}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* Visual Canvas Card representing the Image uploaded by user */}
      <div className="relative w-full max-w-2xl min-h-[380px] sm:min-h-[440px] md:min-h-0 md:aspect-[4/3] lg:aspect-square flex flex-col justify-between p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl border overflow-hidden transition-all duration-500 hover:shadow-2xl select-none"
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
        id={`main-slide-canvas-card-${slide.id}`}
      >
        {/* Render Vector Grid Lines to match the grid background in uploaded images */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-500"
          style={{
            backgroundImage: `linear-gradient(to right, ${theme.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${theme.gridColor} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Outer Elegant Golden/Bronze Border */}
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

        {/* Card Header Title */}
        <div className="relative z-10 w-full flex flex-col items-center">
          <span
            className="font-urdu text-lg sm:text-xl md:text-2xl font-semibold tracking-wide"
            style={{ color: theme.id === 'midnight-slate' ? '#FBBF24' : '#B45309' }}
          >
            {slide.urduTitle || slide.stepName}
          </span>
          <div
            className="w-16 h-0.5 mt-2 rounded-full opacity-60"
            style={{ backgroundColor: theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706' }}
          />
        </div>

        {/* Center Card Content: Arabic & Urdu Translation */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-center items-center px-2 sm:px-4 py-3 sm:py-4 md:py-6 text-center">
          {/* ARABIC BLOCK */}
          {slide.arabic && (
            <div
              className={`w-full transition-all duration-500 transform ${
                showArabic ? 'opacity-100 scale-100' : 'opacity-0 scale-95 h-0 overflow-hidden'
              }`}
            >
              {isInterlinear && slide.wordByWord ? (
                /* Interlinear Translation Word-by-Word View */
                <div className="flex flex-row-reverse flex-wrap justify-center gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 my-3 sm:my-4 max-w-xl mx-auto">
                  {slide.wordByWord.map((wbw, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center gap-1 sm:gap-2 p-1.5 rounded-lg hover:bg-stone-500/10 transition-all duration-200 cursor-pointer"
                      onClick={() => setActiveWordIndex(idx === activeWordIndex ? null : idx)}
                    >
                      <span
                        className="font-arabic text-xl sm:text-2xl md:text-3xl leading-relaxed transition-all"
                        style={{
                          color: theme.id === 'midnight-slate' ? '#FDE047' : '#1C1917',
                          fontWeight: 'bold',
                        }}
                      >
                        {wbw.arabic}
                      </span>
                      <span
                        className="font-urdu text-[11px] sm:text-xs md:text-sm text-stone-500 dark:text-slate-400 font-medium"
                      >
                        {wbw.urdu}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                /* Standard Beautiful Large Arabic View */
                <div className="flex flex-col items-center gap-2 sm:gap-3">
                  <p
                    className="font-arabic text-2xl sm:text-3xl md:text-4xl leading-relaxed text-center px-2 select-text"
                    style={{
                      color: theme.id === 'midnight-slate' ? '#FDE047' : '#1C1917',
                      fontWeight: 'bold',
                      textShadow: theme.id === 'midnight-slate' ? '0 2px 4px rgba(0,0,0,0.4)' : 'none',
                    }}
                  >
                    {slide.arabic}
                  </p>

                  {/* Quick interactive word-by-word list if available */}
                  {slide.wordByWord && (
                    <div className="flex flex-row-reverse flex-wrap justify-center gap-1.5 mt-3 sm:mt-4 max-w-lg">
                      {slide.wordByWord.map((wbw, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveWordIndex(idx === activeWordIndex ? null : idx)}
                          className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium border transition-all cursor-pointer ${
                            activeWordIndex === idx
                              ? 'bg-amber-600 text-white border-amber-600'
                              : 'bg-white/40 dark:bg-slate-800/40 border-stone-200/50 dark:border-slate-700/50 text-stone-500 dark:text-slate-400 hover:bg-white/80 dark:hover:bg-slate-800/80'
                          }`}
                        >
                          <span className="font-arabic mr-1">{wbw.arabic}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Word-by-word detail translation balloon */}
                  {activeWordIndex !== null && slide.wordByWord && (
                    <div className="mt-2 p-1.5 px-3 sm:p-2 sm:px-4 bg-amber-500/10 dark:bg-amber-400/5 border border-amber-500/20 rounded-xl animate-fade-in flex items-center gap-1.5">
                      <span className="font-arabic text-base sm:text-lg font-bold text-amber-700 dark:text-amber-400">
                        {slide.wordByWord[activeWordIndex].arabic}
                      </span>
                      <span className="text-stone-400 text-[9px] sm:text-[10px] uppercase font-sans">ka matlab</span>
                      <span className="font-urdu text-[13px] sm:text-[15px] font-semibold text-stone-800 dark:text-slate-200">
                        {slide.wordByWord[activeWordIndex].urdu}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* URDU TRANSLATION BLOCK */}
          <div
            className={`w-full mt-4 sm:mt-6 md:mt-8 transition-all duration-500 transform ${
              showUrdu ? 'opacity-100 scale-100' : 'opacity-0 scale-95 h-0 overflow-hidden'
            }`}
          >
            <p
              className="font-urdu text-base sm:text-xl md:text-2xl leading-normal text-center select-text max-w-xl mx-auto"
              style={{
                color: theme.id === 'midnight-slate' ? '#E2E8F0' : '#292524',
              }}
            >
              {slide.urdu}
            </p>
          </div>
        </div>

        {/* Card Footer Credits & Page count */}
        <div className="relative z-10 w-full flex items-center justify-between mt-auto">
          <span className="text-[10px] font-sans tracking-wide text-stone-400 dark:text-slate-500 font-medium uppercase">
            نماز کا آسان ترجمہ
          </span>

          {/* Waveform indicator when audio is playing */}
          {isPlayingAudio && (
            <div className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 bg-amber-500 animate-pulse h-full"></span>
              <span className="w-0.5 bg-amber-500 animate-pulse h-2/3"></span>
              <span className="w-0.5 bg-amber-500 animate-pulse h-1/2"></span>
              <span className="w-0.5 bg-amber-500 animate-pulse h-3/4"></span>
            </div>
          )}

          <span className="text-[10px] font-mono tracking-wide text-stone-400 dark:text-slate-500 font-bold uppercase">
            {slide.order} / 16
          </span>
        </div>
      </div>

      {/* Control Actions & Utility Bar */}
      <div className="w-full max-w-2xl flex flex-col md:flex-row items-center justify-between gap-4 bg-white/40 dark:bg-slate-900/40 border border-stone-200/50 dark:border-slate-800/50 p-4 rounded-3xl backdrop-blur-md shadow-sm">
        {/* Navigation buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className={`p-2.5 rounded-xl border border-stone-200 dark:border-slate-800 transition-all cursor-pointer ${
              hasPrev
                ? 'bg-white dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-700 hover:scale-105 active:scale-95'
                : 'bg-stone-100 dark:bg-slate-800/50 text-stone-400 dark:text-slate-600 cursor-not-allowed opacity-50'
            }`}
            title="پچھلا (Previous)"
            id="prev-slide-btn"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => onComplete(slide.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 border-stone-200 dark:border-slate-800 text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-700 hover:border-emerald-300 dark:hover:border-emerald-800'
            }`}
            id="complete-slide-btn"
          >
            <CheckCircle className={`w-4.5 h-4.5 ${isCompleted ? 'text-white' : 'text-stone-400 dark:text-slate-500'}`} />
            <span className="font-urdu text-[13px]">{isCompleted ? 'مکمل ہو گیا' : 'مکمل مارک کریں'}</span>
          </button>

          <button
            onClick={onNext}
            disabled={!hasNext}
            className={`p-2.5 rounded-xl border border-stone-200 dark:border-slate-800 transition-all cursor-pointer ${
              hasNext
                ? 'bg-white dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-700 hover:scale-105 active:scale-95'
                : 'bg-stone-100 dark:bg-slate-800/50 text-stone-400 dark:text-slate-600 cursor-not-allowed opacity-50'
            }`}
            title="اگلا (Next)"
            id="next-slide-btn"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Audio Pronunciation / TTS Controls */}
        {slide.arabic && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleToggleAudio}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isPlayingAudio
                  ? 'bg-amber-600 border-amber-600 text-white animate-pulse'
                  : 'bg-white dark:bg-slate-800 border-stone-200 dark:border-slate-800 text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-700 hover:border-amber-400 dark:hover:border-amber-800'
              }`}
              id="speech-pronounce-btn"
            >
              {isPlayingAudio ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
              <span className="font-urdu text-[13px]">{isPlayingAudio ? 'آواز بند کریں' : 'تلفظ سنیں'}</span>
            </button>

            {/* Audio speed configure dropdown */}
            <select
              value={speechSpeed}
              onChange={(e) => setSpeechSpeed(parseFloat(e.target.value))}
              className="px-2 py-2 bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-stone-600 dark:text-slate-300 font-sans focus:outline-none hover:border-stone-300 select-none cursor-pointer"
            >
              <option value="0.7">انتہائی آہستہ (0.7x)</option>
              <option value="0.85">آہستہ (0.85x)</option>
              <option value="1.0">عام رفتار (1.0x)</option>
            </select>
          </div>
        )}

        {/* Downloader & Sharer Actions */}
        <div className="flex items-center gap-2">
          {/* Toggle Interlinear layout for WordbyWord view */}
          {slide.wordByWord && (
            <button
              onClick={() => setIsInterlinear(!isInterlinear)}
              className={`p-2.5 rounded-xl border border-stone-200 dark:border-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer ${
                isInterlinear
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-700'
              }`}
              title="انٹرلینیئر ویو (Interlinear Layout)"
              id="toggle-interlinear-layout"
            >
              <BookOpen className="w-5 h-5" />
            </button>
          )}

          {/* Test Yourself button: Hide/Show Urdu Translation */}
          <button
            onClick={() => setShowUrdu(!showUrdu)}
            className={`p-2.5 rounded-xl border border-stone-200 dark:border-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer ${
              !showUrdu
                ? 'bg-purple-600 border-purple-600 text-white'
                : 'bg-white dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-700'
            }`}
            title={showUrdu ? 'ترجمہ چھپائیں (Hide Translation)' : 'ترجمہ دکھائیں (Show Translation)'}
            id="toggle-hide-urdu-translation"
          >
            {showUrdu ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>

          {/* Download Slide Card as Beautiful PNG */}
          <button
            onClick={() => downloadSlideCard(slide, theme)}
            className="p-2.5 bg-white dark:bg-slate-800 hover:bg-stone-50 dark:hover:bg-slate-700 border border-stone-200 dark:border-slate-800 text-stone-700 dark:text-slate-300 rounded-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            title="کارڈ ڈاؤنلوڈ کریں (Download Card)"
            id="download-slide-card-png"
          >
            <Download className="w-5 h-5" />
          </button>

          {/* Share on WhatsApp */}
          <button
            onClick={handleWhatsAppShare}
            className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            title="واٹس ایپ پر شیئر کریں"
            id="share-whatsapp-btn"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Autoplay Slider settings */}
      <div className="w-full max-w-2xl flex items-center justify-between gap-4 px-4 py-3 bg-stone-100/50 dark:bg-slate-950/20 rounded-2xl border border-stone-200/20 dark:border-slate-800/20 font-sans">
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleAutoplay}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
              isAutoplay
                ? 'bg-amber-600 text-white'
                : 'bg-stone-200 dark:bg-slate-800 text-stone-600 dark:text-slate-300'
            }`}
            id="autoplay-toggle-btn"
          >
            {isAutoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAutoplay ? 'خودکار پلے آن' : 'خودکار پلے (Autoplay)'}</span>
          </button>
        </div>

        {isAutoplay && (
          <div className="flex items-center gap-3 animate-fade-in">
            <span className="text-[11px] font-semibold text-stone-500 dark:text-slate-400">
              وقفہ (Delay): {autoplayDelay} سیکنڈ
            </span>
            <input
              type="range"
              min="4"
              max="15"
              value={autoplayDelay}
              onChange={(e) => setAutoplayDelay(parseInt(e.target.value))}
              className="w-24 md:w-32 h-1 bg-stone-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
          </div>
        )}

        <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
          دائیں اور بائیں کی بورڈ تیر کیز کا استعمال بھی کر سکتے ہیں۔
        </div>
      </div>

      {/* Slide Explanation & Tafsir Panel */}
      {slide.explanation && (
        <div className="w-full max-w-2xl bg-white/40 dark:bg-slate-900/40 p-5 rounded-3xl border border-stone-200/50 dark:border-slate-800/50 shadow-sm backdrop-blur-md">
          <h3 className="text-[14px] font-semibold tracking-wide text-stone-800 dark:text-slate-300 uppercase font-sans mb-2 flex items-center gap-2">
            <HelpCircle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />
            <span>عملی وضاحت اور فضیلت (Explanation)</span>
          </h3>
          <p className="font-urdu text-[16px] text-stone-600 dark:text-slate-300 leading-relaxed text-right">
            {slide.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
