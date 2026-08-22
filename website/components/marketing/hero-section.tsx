'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/components/ui/code-block';
import { Copy, Check, Terminal, Zap, ShieldCheck, Activity, Globe, ArrowRight, Database, AlertTriangle } from 'lucide-react';

export function HeroSection() {
  const { t, lang } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [codeTab, setCodeTab] = useState<'typed' | 'manual'>('typed');

  const copyCommand = () => {
    navigator.clipboard.writeText('npm install @rhinoq/node@next pg');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeSnippets = {
    typed: `// ✅ @rhinoq/node: Typed App Definition
import {
  defineRhinoQApplication
} from '@rhinoq/node';

const rhinoq = defineRhinoQApplication({
  profile: {
    name: 'reports',
    adapters: [bullmqAdapter]
  },
  tasks: (task) => ({
    exportReport: task({
      name: 'report.export',
      run: async ({ reportId }, context) =>
        generateReport(reportId, context.progress),
    }),
  }),
});

const application = await rhinoq.start({
  pool,
  ownerFromNodeRequest: (req) =>
    req.headers['x-user-id'],
  http: {
    operatorToken: process.env.RHINOQ_OPERATOR_TOKEN
  },
});

// Dispatch typed task with owner & payload
await application.tasks.exportReport.dispatch({
  id: 'report-42',
  ownerId: user.id,
  payload: { reportId: '42' },
});`,

    manual: `// ✅ @rhinoq/node: Manual Runtime Adapter
import {
  createManualRuntimeAdapter,
  createRhinoQApp,
} from '@rhinoq/node';

const adapter = createManualRuntimeAdapter(
  'manual',
  'reports'
);

const app = await createRhinoQApp({
  pool,
  adapters: [adapter],
  ownerFromNodeRequest: (req) =>
    req.headers['x-user-id'],
});

const http = app.http({
  operatorToken: process.env.RHINOQ_OPERATOR_TOKEN,
});

// Register custom operator token route
console.log('RhinoQ manual runtime ready.');`,
  };

  return (
    <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden bg-slate-950">
      {/* Glow Backdrops */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top-Aligned Grid Layout (items-start) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan" className="gap-1.5 shadow-sm">
                <Zap className="w-3.5 h-3.5" />
                {t.hero.badge}
              </Badge>
              <Badge variant="sky" className="text-[11px] font-mono">
                Apache-2.0 License
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.2]">
              {t.hero.titlePrefix}{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent block sm:inline">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Public Beta Warning Banner */}
            <div className="w-full p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t.hero.betaNotice}</span>
            </div>

            {/* Install command pill (Responsive) */}
            <div className="w-full sm:w-auto">
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-xs sm:text-sm text-slate-200 shadow-inner w-full">
                <div className="flex items-center gap-2 min-w-0">
                  <Terminal className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="truncate">npm install @rhinoq/node@next pg</span>
                </div>
                <button
                  onClick={copyCommand}
                  className="ml-2 p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors shrink-0"
                  title={t.hero.copyCommand}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* CTA Buttons (Mobile Full Width) */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1 w-full sm:w-auto">
              <Link href="/docs" className="w-full sm:w-auto">
                <Button size="lg" variant="primary" className="w-full sm:w-auto">
                  {t.hero.primaryCta}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
              <Link href="/api-reference" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  {t.hero.secondaryCta}
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Code Card */}
          <div className="lg:col-span-6 w-full">
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl w-full flex flex-col min-h-[440px] sm:min-h-[480px]">
              <div className="px-3.5 py-3 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-1.5 text-xs font-mono text-slate-400 hidden sm:inline">TypeScript API</span>
                </div>

                <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 text-[10px] sm:text-[11px] font-mono shrink-0">
                  <button
                    onClick={() => setCodeTab('typed')}
                    className={`px-2.5 sm:px-3 py-1 rounded-md font-bold transition-all ${
                      codeTab === 'typed'
                        ? 'bg-sky-500 text-slate-950 shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    defineRhinoQApp
                  </button>
                  <button
                    onClick={() => setCodeTab('manual')}
                    className={`px-2.5 sm:px-3 py-1 rounded-md font-bold transition-all ${
                      codeTab === 'manual'
                        ? 'bg-amber-500 text-slate-950 shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    createRhinoQApp
                  </button>
                </div>
              </div>

              {/* CodeBlock */}
              <div className="w-full overflow-x-auto flex-1 bg-[#1e1e1e]">
                <CodeBlock
                  code={codeSnippets[codeTab]}
                  language="typescript"
                  showCopy={false}
                />
              </div>

              <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5 text-emerald-400 truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  @rhinoq/node (v0.1.0-beta.21)
                </span>
                <span className="shrink-0">TS 5.x</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full Width Capability Banner (Mobile Responsive) */}
        <div className="w-full mt-10 pt-6 border-t border-slate-800/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full">
            <div className="px-3 py-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-2 text-sky-400 font-semibold text-xs sm:text-sm text-center leading-tight hover:border-sky-500/30 transition-colors shadow-md">
              <Database className="w-4 h-4 shrink-0" />
              <span>{t.hero.stats.throughput}</span>
            </div>
            <div className="px-3 py-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-2 text-cyan-400 font-semibold text-xs sm:text-sm text-center leading-tight hover:border-cyan-500/30 transition-colors shadow-md">
              <Activity className="w-4 h-4 shrink-0" />
              <span>{t.hero.stats.latency}</span>
            </div>
            <div className="px-3 py-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-2 text-emerald-400 font-semibold text-xs sm:text-sm text-center leading-tight hover:border-emerald-500/30 transition-colors shadow-md">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{t.hero.stats.reliability}</span>
            </div>
            <div className="px-3 py-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-2 text-blue-400 font-semibold text-xs sm:text-sm text-center leading-tight hover:border-blue-500/30 transition-colors shadow-md">
              <Globe className="w-4 h-4 shrink-0" />
              <span>{t.hero.stats.languages}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
