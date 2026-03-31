"use client";

import { Noto_Sans_Arabic } from 'next/font/google';

const notoArabic = Noto_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'] });

export default function ResourceHeader({ lang = 'en', onLangChange }) {
  const showSwitcher = typeof onLangChange === 'function';
  const label = lang === 'ar' ? 'English' : 'العربية';
  const isArabicLabel = label === 'العربية';
  const handleToggle = () => onLangChange?.(lang === 'ar' ? 'en' : 'ar');

  return (
    <header
      className="shadow-md border-b border-gray-200 dark:border-zinc-800 px-2 sm:px-6 py-2"
      style={{ backgroundColor: '#1b1464' }}
    >
      <div className="flex items-center gap-2 sm:gap-4 w-full max-w-6xl mx-auto">
        <picture className="h-10 sm:h-16 w-auto flex-shrink-0">
          <source media="(max-width: 640px)" srcSet="/ACTED_LOGO_white.png" />
          <img src="/acted-logo.png" alt="ACTED Logo" className="h-10 sm:h-16 w-auto" />
        </picture>
        <h1 className="flex-1 text-center text-base sm:text-2xl font-bold text-white truncate">
          {lang === 'ar' ? 'بوابة الموارد' : 'Resources Hub'}
        </h1>
        {showSwitcher ? (
          <div className="flex-shrink-0 flex justify-end sm:justify-center min-w-[80px]">
            <button
              type="button"
              onClick={handleToggle}
              className={`inline-flex w-20 items-center justify-center gap-1 rounded-[10px] bg-white text-center font-semibold text-[#1b1464] shadow-sm border border-transparent hover:border-white transition-colors px-[10px] py-[5px] text-xs sm:text-sm ${isArabicLabel ? notoArabic.className : ''}`}
              aria-label={lang === 'ar' ? 'تغيير اللغة' : 'Language Switch'}
            >
              <img src="/translate.png" alt="Translate icon" className="w-4 h-4" />
              <span>{label}</span>
            </button>
          </div>
        ) : (
          <div className="flex-shrink-0 w-[110px] sm:w-[170px]" />
        )}
      </div>
    </header>
  );
}
