import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { Theme } from '../types';
import { CheckCircle2, XCircle, Award, RefreshCw, HelpCircle, ArrowRight, Star } from 'lucide-react';

interface QuizSectionProps {
  theme: Theme;
}

export default function QuizSection({ theme }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    if (optionIdx === currentQuestion.answerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  // Score analysis text in Urdu
  const getFeedbackMessage = () => {
    const percentage = (score / QUIZ_QUESTIONS.length) * 100;
    if (percentage === 100) {
      return {
        title: 'ماشاء اللہ! بہترین کارکردگی',
        subtitle: 'آپ کو نماز کے تمام کلمات کا ترجمہ مکمل یاد ہے۔ اللہ مبارک فرمائے۔',
        stars: 3,
      };
    } else if (percentage >= 60) {
      return {
        title: 'الحمد للہ! بہت خوب',
        subtitle: 'آپ کی کارکردگی بہت اچھی ہے۔ تھوڑی سی مزید توجہ سے آپ کمال حاصل کر سکتے ہیں۔',
        stars: 2,
      };
    } else {
      return {
        title: 'کوشش جاری رکھیں!',
        subtitle: 'سلائیڈ شو کی مدد سے ترجمہ دوبارہ پڑھیں اور پھر ٹیسٹ دیں۔ آپ ضرور کامیاب ہوں گے۔',
        stars: 1,
      };
    }
  };

  if (showResult) {
    const feedback = getFeedbackMessage();
    return (
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl text-center animate-scale-up font-sans">
        <div className="flex flex-col items-center gap-4">
          {/* Trophy / Award badge */}
          <div className="relative">
            <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/30 text-amber-600 dark:text-amber-400">
              <Award className="w-10 h-10 animate-bounce" />
            </div>
            {/* Decorative Stars */}
            <div className="absolute -top-1 -right-1 flex gap-1 text-amber-500">
              {Array.from({ length: feedback.stars }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
          </div>

          <h2 className="text-2xl font-bold font-serif text-stone-900 dark:text-amber-200 mt-2">
            ٹیسٹ مکمل ہو گیا!
          </h2>

          {/* Score display */}
          <div className="my-4">
            <span className="text-5xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">
              {score}
            </span>
            <span className="text-stone-400 font-bold font-mono text-xl"> / {QUIZ_QUESTIONS.length}</span>
            <p className="text-xs text-stone-400 font-medium tracking-wide uppercase mt-1">
              درست جوابات (Correct Answers)
            </p>
          </div>

          {/* Urdu feedback */}
          <div className="bg-amber-50/60 dark:bg-amber-950/10 border border-amber-100/60 dark:border-amber-900/30 rounded-2xl p-4 w-full">
            <h3 className="font-urdu text-lg font-bold text-amber-900 dark:text-amber-300">
              {feedback.title}
            </h3>
            <p className="font-urdu text-[14px] text-stone-600 dark:text-slate-300 leading-relaxed mt-1.5">
              {feedback.subtitle}
            </p>
          </div>

          {/* Quick Review Summary */}
          <div className="w-full text-right mt-4 border-t border-stone-100 dark:border-slate-800 pt-4">
            <h4 className="text-xs font-bold text-stone-400 dark:text-slate-500 uppercase tracking-widest mb-3">
              ٹیسٹ کا خلاصہ (Review Questions)
            </h4>
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {QUIZ_QUESTIONS.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-3 bg-stone-50 dark:bg-slate-950/40 rounded-xl border border-stone-200/40 dark:border-slate-800/40 flex flex-col items-end gap-1"
                >
                  <span className="font-arabic font-bold text-base text-stone-800 dark:text-amber-200">
                    {q.arabic}
                  </span>
                  <span className="font-urdu text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                    <span>{q.options[q.answerIndex]}</span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleRestart}
            className="w-full flex items-center justify-center gap-2 mt-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl text-sm font-semibold shadow-sm hover:scale-102 active:scale-98 transition-all cursor-pointer font-sans"
            id="restart-quiz-btn"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            <span>دوبارہ ٹیسٹ شروع کریں (Retake Quiz)</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl animate-fade-in font-sans">
      {/* Top statistics and Progress */}
      <div className="flex items-center justify-between mb-6 border-b border-stone-100 dark:border-slate-800 pb-4">
        <div className="flex flex-col">
          <span className="text-xs text-stone-400 font-bold uppercase tracking-widest">
            Namaz Translation Quiz
          </span>
          <span className="text-xs font-semibold text-stone-600 dark:text-slate-300 mt-1">
            سوال {currentIndex + 1} از {QUIZ_QUESTIONS.length}
          </span>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-1.5 flex items-center gap-1.5">
          <span className="text-xs font-bold text-amber-700 dark:text-amber-400">اسکور (Score):</span>
          <span className="text-sm font-bold font-mono text-amber-800 dark:text-amber-300">{score}</span>
        </div>
      </div>

      {/* Progress timeline bar */}
      <div className="w-full h-1.5 bg-stone-100 dark:bg-slate-800 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-amber-500 rounded-full transition-all duration-500"
          style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
        />
      </div>

      {/* Question Card Display */}
      <div
        className="w-full rounded-2xl p-6 mb-6 text-center shadow-inner relative border"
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
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 dark:text-slate-500 flex items-center justify-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>اس عربی عبارت کا صحیح ترجمہ کیا ہے؟</span>
        </span>
        <h3
          className="font-arabic text-2xl md:text-3xl leading-relaxed text-center font-bold my-4 select-none"
          style={{
            color: theme.id === 'midnight-slate' ? '#FDE047' : '#1C1917',
          }}
        >
          {currentQuestion.arabic}
        </h3>
      </div>

      {/* Options List */}
      <div className="space-y-3">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrect = idx === currentQuestion.answerIndex;
          const isWrong = isSelected && !isCorrect;

          let btnStyles =
            'border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-850 text-stone-700 dark:text-slate-200 hover:border-amber-400 hover:bg-stone-50/50 dark:hover:bg-slate-800/50';

          if (isAnswered) {
            if (isCorrect) {
              btnStyles = 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 font-semibold';
            } else if (isWrong) {
              btnStyles = 'border-rose-500 bg-rose-500/10 text-rose-900 dark:text-rose-300';
            } else {
              btnStyles = 'border-stone-100 dark:border-slate-800 opacity-50 text-stone-400';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={isAnswered}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border text-right transition-all duration-200 ${btnStyles} ${
                !isAnswered ? 'cursor-pointer hover:scale-[1.01]' : 'cursor-default'
              }`}
              id={`quiz-option-btn-${idx}`}
            >
              <div className="flex items-center gap-2.5">
                {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />}
                {isAnswered && isWrong && <XCircle className="w-5 h-5 text-rose-600 fill-rose-100" />}
                {!isAnswered && (
                  <div className="w-5 h-5 rounded-full border border-stone-300 dark:border-slate-700 flex items-center justify-center text-[10px] font-bold text-stone-400">
                    {idx + 1}
                  </div>
                )}
              </div>
              <span className="font-urdu text-[15px] md:text-base leading-tight pr-1">
                {option}
              </span>
            </button>
          );
        })}
      </div>

      {/* Explanation of answer */}
      {isAnswered && (
        <div className="mt-5 p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl animate-fade-in">
          <p className="font-urdu text-sm text-stone-600 dark:text-slate-300 leading-relaxed text-right">
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      {/* Next question trigger */}
      {isAnswered && (
        <button
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-2 mt-6 py-3.5 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl text-sm font-semibold shadow-sm hover:scale-102 active:scale-98 transition-all cursor-pointer font-sans"
          id="quiz-next-btn"
        >
          <span>
            {currentIndex === QUIZ_QUESTIONS.length - 1 ? 'نتیجہ دیکھیں (Show Results)' : 'اگلا سوال (Next Question)'}
          </span>
          <ArrowRight className="w-4.5 h-4.5" />
        </button>
      )}
    </div>
  );
}
