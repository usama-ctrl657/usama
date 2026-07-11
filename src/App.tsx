/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ThemeSelector from './components/ThemeSelector';
import SidebarIndex from './components/SidebarIndex';
import SlideViewer from './components/SlideViewer';
import ScrollFeed from './components/ScrollFeed';
import QuizSection from './components/QuizSection';
import { SLIDES, THEMES } from './data';
import { Theme } from './types';
import { BookOpen, HelpCircle, Heart, Star, CheckCircle, Share2, Compass } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'slides' | 'feed' | 'wordbyword' | 'quiz'>('slides');
  const [currentSlideId, setCurrentSlideId] = useState<string>('cover');
  const [currentTheme, setCurrentTheme] = useState<Theme>(THEMES[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [completedSlides, setCompletedSlides] = useState<string[]>(() => {
    const saved = localStorage.getItem('namaz_completed_slides');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist completed slides
  useEffect(() => {
    localStorage.setItem('namaz_completed_slides', JSON.stringify(completedSlides));
  }, [completedSlides]);

  // Handle Keyboard Arrow Keys for Slide navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'slides' && activeTab !== 'wordbyword') return;
      
      const currentIndex = SLIDES.findIndex((s) => s.id === currentSlideId);
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        if (currentIndex < SLIDES.length - 1) {
          setCurrentSlideId(SLIDES[currentIndex + 1].id);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        if (currentIndex > 0) {
          setCurrentSlideId(SLIDES[currentIndex - 1].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlideId, activeTab]);

  const currentSlide = SLIDES.find((s) => s.id === currentSlideId) || SLIDES[0];
  const currentIndex = SLIDES.findIndex((s) => s.id === currentSlideId);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentSlideId(SLIDES[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      setCurrentSlideId(SLIDES[currentIndex + 1].id);
    }
  };

  const handleCompleteToggle = (slideId: string) => {
    setCompletedSlides((prev) =>
      prev.includes(slideId) ? prev.filter((id) => id !== slideId) : [...prev, slideId]
    );
  };

  const handleSelectSlide = (slideId: string) => {
    setCurrentSlideId(slideId);
    if (activeTab === 'quiz' || activeTab === 'feed') {
      setActiveTab('slides');
    }
  };

  // Calculate learning progress metrics
  const progressPercent = Math.round((completedSlides.length / SLIDES.length) * 100);

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-all duration-500 pb-12 ${currentTheme.bgClass} ${currentTheme.textClass}`}>
      
      {/* Top Navigation & App Header */}
      <Header
        activeTab={activeTab === 'wordbyword' ? 'wordbyword' : activeTab}
        setActiveTab={(tab) => {
          if (tab === 'wordbyword') {
            setActiveTab('wordbyword');
          } else {
            setActiveTab(tab);
          }
        }}
        onOpenSidebar={() => setIsSidebarOpen(true)}
      />

      {/* Floating Index Sidebar Drawer */}
      <SidebarIndex
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentSlideId={currentSlideId}
        onSelectSlide={handleSelectSlide}
        completedSlides={completedSlides}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 md:py-10 flex flex-col items-center gap-8 animate-fade-in">
        
        {/* Progress Tracker Widget */}
        <div className="w-full max-w-2xl bg-white/40 dark:bg-slate-900/40 p-4 rounded-3xl border border-stone-200/50 dark:border-slate-800/50 backdrop-blur-md shadow-sm font-sans flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 dark:bg-amber-400/5 border border-amber-500/20 text-amber-700 dark:text-amber-400 rounded-2xl">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-700 dark:text-slate-200">آپ کی سیکھنے کی پیشرفت (Your Progress)</h4>
              <p className="text-[11px] text-stone-500 dark:text-slate-400 mt-0.5">
                {completedSlides.length} میں سے {SLIDES.length} مراحل مکمل ہو چکے ہیں
              </p>
            </div>
          </div>

          {/* Graphical Progress Bar */}
          <div className="flex items-center gap-3 w-full md:w-auto flex-1 md:flex-none justify-end">
            <div className="w-32 md:w-40 h-2 bg-stone-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-bold font-mono text-stone-600 dark:text-slate-300">
              {progressPercent}%
            </span>
          </div>
        </div>

        {/* Dynamic Display based on active Tab */}
        {activeTab === 'slides' || activeTab === 'wordbyword' ? (
          /* Slide View (Interlinear or standard based on active tab) */
          <div className="w-full flex flex-col items-center gap-8">
            <SlideViewer
              slide={currentSlide}
              theme={currentTheme}
              onPrev={handlePrev}
              onNext={handleNext}
              hasPrev={currentIndex > 0}
              hasNext={currentIndex < SLIDES.length - 1}
              onComplete={handleCompleteToggle}
              isCompleted={completedSlides.includes(currentSlide.id)}
            />
            {/* Display word-by-word info notice if they clicked WordbyWord tab */}
            {activeTab === 'wordbyword' && !currentSlide.arabic && (
              <div className="p-4 bg-amber-500/10 dark:bg-amber-400/5 border border-amber-500/20 rounded-2xl max-w-md text-center">
                <p className="font-urdu text-sm text-amber-900 dark:text-amber-400">
                  اس سلائیڈ پر کوئی عربی عبارت موجود نہیں ہے۔ لفظ بہ لفظ دیکھنے کے لیے ثناء، تسمیہ یا سورتوں والی سلائیڈز پر جائیں۔
                </p>
              </div>
            )}
          </div>
        ) : activeTab === 'feed' ? (
          /* Continuous vertical list feed */
          <ScrollFeed
            theme={currentTheme}
            completedSlides={completedSlides}
            onComplete={handleCompleteToggle}
          />
        ) : (
          /* Interactive translation test / quiz */
          <QuizSection theme={currentTheme} />
        )}

        {/* Theme Changer selector at the bottom */}
        <div className="w-full max-w-2xl mt-4">
          <ThemeSelector currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
        </div>
      </main>

      {/* Decorative footer */}
      <footer className="w-full flex flex-col items-center gap-4 text-center mt-12 px-6 border-t border-stone-200/30 dark:border-slate-800/20 pt-6">
        <div className="flex items-center gap-1 text-xs text-stone-500 dark:text-slate-400 font-sans">
          <span>بنایا گیا ہے خلوصِ دل کے ساتھ</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>اور صدقہ جاریہ کی نیت سے</span>
        </div>
        <p className="font-urdu text-[15px] text-stone-400 dark:text-slate-500 max-w-md leading-relaxed">
          "جب تک تم نماز کے لفظوں کا مطلب نہیں سمجھو گے، اس کی مٹھاس محسوس نہیں کر پاؤ گے۔ نیکی کو روکو مت، آگے شیئر کرو!"
        </p>
        <p className="text-[10px] text-stone-400 dark:text-slate-600 font-sans mt-1">
          &copy; {new Date().getFullYear()} Namaz Tarjuma Guide. All Rights Reserved. Crafted for Netlify Deployment.
        </p>
      </footer>
    </div>
  );
}
