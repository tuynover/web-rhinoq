'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import { Globe, Menu, X, Cpu, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SiteHeader() {
  const { lang, t, toggleLanguage } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
            <Cpu className="w-5 h-5 text-slate-950" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">
            Rhino<span className="text-sky-400">Q</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <Link href="/#features" className="hover:text-sky-400 transition-colors">
            {t.nav.features}
          </Link>
          <Link href="/#architecture" className="hover:text-sky-400 transition-colors">
            {t.nav.architecture}
          </Link>
          <Link href="/#examples" className="hover:text-sky-400 transition-colors">
            {t.nav.codeExamples}
          </Link>
          <Link href="/docs" className="hover:text-sky-400 transition-colors">
            {t.nav.docs}
          </Link>
          <Link href="/api-reference" className="hover:text-sky-400 transition-colors">
            {t.nav.api}
          </Link>
          <Link href="/playground" className="hover:text-sky-400 transition-colors">
            {t.nav.playground}
          </Link>
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-semibold transition-all"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span className="uppercase tracking-wider font-bold">{lang === 'en' ? 'EN' : 'VI'}</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400 text-[10px]">{lang === 'en' ? 'Tiếng Việt' : 'English'}</span>
          </button>

          {/* GitHub link */}
          <a
            href="https://github.com/RhinoQDev/RhinoQ.git"
            target="_blank"
            rel="noreferrer"
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            aria-label="GitHub Repository"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          {/* Get Started CTA */}
          <Link href="/docs">
            <Button size="sm" variant="primary">
              {t.nav.getStarted}
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-sky-400 uppercase"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === 'en' ? 'EN' : 'VI'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950 px-4 py-5 flex flex-col gap-4">
          <Link
            href="/#features"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-sky-400 py-1"
          >
            {t.nav.features}
          </Link>
          <Link
            href="/#architecture"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-sky-400 py-1"
          >
            {t.nav.architecture}
          </Link>
          <Link
            href="/#examples"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-sky-400 py-1"
          >
            {t.nav.codeExamples}
          </Link>
          <Link
            href="/docs"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-sky-400 py-1"
          >
            {t.nav.docs}
          </Link>
          <Link
            href="/api-reference"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-sky-400 py-1"
          >
            {t.nav.api}
          </Link>
          <Link
            href="/playground"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-sky-400 py-1"
          >
            {t.nav.playground}
          </Link>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <Link href="/docs" onClick={() => setMobileMenuOpen(false)} className="w-full">
              <Button size="md" variant="primary" className="w-full">
                {t.nav.getStarted}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
