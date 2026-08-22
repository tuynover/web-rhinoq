'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import { Cpu } from 'lucide-react';

export function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-cyan-600 flex items-center justify-center text-slate-950 font-black">
                <Cpu className="w-4 h-4 text-slate-950" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Rhino<span className="text-sky-400">Q</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              {t.footer.description}
            </p>
          </div>

          {/* Product Links */}
          <div className="flex flex-col gap-3 text-xs">
            <span className="font-mono text-slate-200 uppercase font-bold tracking-wider">
              {t.footer.product}
            </span>
            <Link href="/#features" className="hover:text-sky-400 transition-colors">
              {t.nav.features}
            </Link>
            <Link href="/#architecture" className="hover:text-sky-400 transition-colors">
              {t.nav.architecture}
            </Link>
            <Link href="/#examples" className="hover:text-sky-400 transition-colors">
              {t.nav.codeExamples}
            </Link>
            <Link href="/playground" className="hover:text-sky-400 transition-colors">
              {t.nav.playground}
            </Link>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-3 text-xs">
            <span className="font-mono text-slate-200 uppercase font-bold tracking-wider">
              {t.footer.resources}
            </span>
            <Link href="/docs" className="hover:text-sky-400 transition-colors">
              {t.nav.docs}
            </Link>
            <Link href="/api-reference" className="hover:text-sky-400 transition-colors">
              {t.nav.api}
            </Link>
            <a
              href="https://github.com/RhinoQDev/RhinoQ"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              GitHub Repository
            </a>
            <a
              href="https://www.npmjs.com/package/@rhinoq/node"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              NPM Package (@rhinoq/node)
            </a>
          </div>

          {/* Community & Deployment */}
          <div className="flex flex-col gap-3 text-xs">
            <span className="font-mono text-slate-200 uppercase font-bold tracking-wider">
              {t.footer.community}
            </span>
            <p className="text-slate-400 text-xs">
              Public Beta (v0.1.0-beta.21) for evaluation and controlled pilots.
            </p>
            <div className="pt-2 text-[11px] text-slate-400 font-mono">
              <a
                href="https://github.com/RhinoQDev/RhinoQ/blob/main/LICENSE"
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 hover:underline"
              >
                Released under Apache-2.0 License
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>{t.footer.copyright}</span>
          <span className="text-slate-400 font-mono">Hosted on Render Static Site</span>
        </div>
      </div>
    </footer>
  );
}
