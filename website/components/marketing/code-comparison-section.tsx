'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/lib/i18n/context';
import { Badge } from '@/components/ui/badge';
import { CodeBlock } from '@/components/ui/code-block';
import { CheckCircle2, ShieldCheck, Box, Zap } from 'lucide-react';

export function CodeComparisonSection() {
  const { t, lang } = useTranslation();
  const [activeScenario, setActiveScenario] = useState<'runtimes' | 'progress' | 'operator'>('runtimes');

  const scenarioCode = {
    runtimes: {
      bullmq: `// ⚡ BullMQ: Raw Job Queue & Worker
import { Queue, Worker } from 'bullmq';

const connection = { host: 'localhost', port: 6379 };
const queue = new Queue('reports', { connection });

// Application worker processes raw job
new Worker('reports', async (job) => {
  return await processReport(job.data);
}, { connection });`,

      rhinoq: `// ✅ @rhinoq/node: Wraps Task API & Task Center
import {
  createBullMQIntegration,
  createRhinoQApp,
} from '@rhinoq/node';

const bullmqAdapter = createBullMQIntegration({
  queue,
  queueEvents,
});

const app = await createRhinoQApp({
  pool,
  adapters: [bullmqAdapter],
  ownerFromNodeRequest: (req) =>
    req.headers['x-user-id'],
});`,
    },

    progress: {
      bullmq: `// ⚡ BullMQ job.updateProgress()
new Worker('reports', async (job) => {
  await job.updateProgress(50);
  // Note: App must build custom SSE & UI
});`,

      rhinoq: `// ✅ RhinoQ: SSE Stream & Task Center UI
const rhinoq = defineRhinoQApplication({
  profile: {
    name: 'reports',
    adapters: [bullmqAdapter]
  },
  tasks: (task) => ({
    exportReport: task({
      name: 'report.export',
      run: async (payload, { progress }) => {
        await progress(50); // Auto SSE stream
      },
    }),
  }),
});`,
    },

    operator: {
      bullmq: `// ⚡ Manual provider failure reconciliation
// If a provider fails, developers must manually
// inspect DB rows and run custom scripts.`,

      rhinoq: `// ✅ RhinoQ: Guarded Repair & Evidence
// Preview → Approval → Callback → Post-check
const evidence = await workbench
  .getEvidencePassport(taskId);`,
    },
  };

  return (
    <section className="py-16 md:py-24 bg-slate-950/90 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <Badge variant="cyan" className="gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Honest Capability Comparison' : 'Ma trận Khả năng Trung thực'}
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.codeComparison.title}
          </h2>
          <p className="text-base text-slate-300">
            {t.codeComparison.subtitle}
          </p>
        </div>

        {/* Scenario Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 font-mono text-xs max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveScenario('runtimes')}
              className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                activeScenario === 'runtimes'
                  ? 'bg-sky-500 text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.codeComparison.tabs.delayed}
            </button>
            <button
              onClick={() => setActiveScenario('progress')}
              className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                activeScenario === 'progress'
                  ? 'bg-sky-500 text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.codeComparison.tabs.retries}
            </button>
            <button
              onClick={() => setActiveScenario('operator')}
              className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                activeScenario === 'operator'
                  ? 'bg-sky-500 text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.codeComparison.tabs.workflows}
            </button>
          </div>
        </div>

        {/* Comparison Side-by-Side Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* BullMQ Standalone Card */}
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800/90 p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span className="text-base sm:text-lg font-bold text-slate-200 flex items-center gap-2">
                <Box className="w-5 h-5 text-amber-400 shrink-0" />
                {t.codeComparison.beforeTitle}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-mono font-bold shrink-0">
                {t.codeComparison.beforeBadge}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.codeComparison.beforeDesc}
            </p>
            <CodeBlock
              code={scenarioCode[activeScenario].bullmq}
              language="typescript"
              showCopy={false}
            />
          </div>

          {/* RhinoQ Task & Operator Layer Card */}
          <div className="rounded-2xl bg-slate-900/80 border border-sky-500/40 p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                {t.codeComparison.afterTitle}
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-full bg-sky-500 text-slate-950 text-[10px] font-extrabold uppercase font-mono shadow-sm shrink-0">
                  RhinoQ Value-Add
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[11px] font-mono font-bold shrink-0">
                  {t.codeComparison.afterBadge}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.codeComparison.afterDesc}
            </p>
            <CodeBlock
              code={scenarioCode[activeScenario].rhinoq}
              language="typescript"
              showCopy={false}
            />
          </div>
        </div>

        {/* What You Keep / What RhinoQ Supplies Table */}
        <div className="mt-12 p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
            {lang === 'en' ? 'Responsibility Separation Matrix' : 'Bảng Phân định Trách nhiệm'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 bg-slate-950/80 p-4 rounded-xl border border-slate-800">
              <span className="font-bold text-amber-400 uppercase font-mono text-[11px] block">
                {lang === 'en' ? 'Application Retains / Writes:' : 'Ứng dụng tự làm / giữ lại:'}
              </span>
              <ul className="space-y-1.5 text-slate-300">
                <li>• Business handlers & payload definitions</li>
                <li>• Authentication & tenant identity policy</li>
                <li>• Business tables & domain invariants</li>
                <li>• Provider credentials & readback logic</li>
              </ul>
            </div>
            <div className="space-y-2 bg-slate-950/80 p-4 rounded-xl border border-sky-500/30">
              <span className="font-bold text-sky-400 uppercase font-mono text-[11px] block">
                {lang === 'en' ? 'RhinoQ Platform Supplies:' : 'RhinoQ cung cấp:'}
              </span>
              <ul className="space-y-1.5 text-slate-200 font-semibold">
                <li>• Durable Task & Execution lifecycle storage</li>
                <li>• Owner-scoped Task API & Task Center React UI</li>
                <li>• SSE stream with automatic polling fallback</li>
                <li>• Workbench operator console & guarded repair</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
