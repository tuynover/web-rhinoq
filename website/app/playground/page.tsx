'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Terminal, Play, CheckCircle2, AlertTriangle, ShieldAlert, Cpu, Database } from 'lucide-react';

export default function PlaygroundPage() {
  const { lang, t } = useTranslation();
  const [engine, setEngine] = useState<'postgres' | 'bullmq'>('postgres');
  const [taskName, setTaskName] = useState('report.export');
  const [payloadText, setPayloadText] = useState('{\n  "reportId": "rep_99812",\n  "format": "pdf",\n  "userId": "usr_401"\n}');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    `[INFO] RhinoQ Playground Engine initialized. Mode: Browser-Only Simulation.`,
    `[READY] Select runtime adapter and click "Simulate Task Dispatch" to test task execution lifecycle.`,
  ]);

  const handlePayloadChange = (val: string) => {
    setPayloadText(val);
    try {
      if (val.trim() !== '') {
        JSON.parse(val);
      }
      setJsonError(null);
    } catch (err: any) {
      setJsonError(err.message || 'Invalid JSON format');
    }
  };

  const handleSimulate = () => {
    try {
      JSON.parse(payloadText);
    } catch (err) {
      setJsonError('Invalid JSON format. Cannot dispatch task.');
      return;
    }

    setIsProcessing(true);
    const taskId = `task_${Math.floor(Math.random() * 90000) + 10000}`;
    const timestamp = new Date().toLocaleTimeString();

    setLogs((prev) => [
      ...prev,
      `--------------------------------------------------`,
      `[${timestamp}] [DISPATCH] Dispatching Task "${taskName}" via @rhinoq/node ApplicationClient...`,
      `[${timestamp}] [ENGINE] Task record persisted via ${engine === 'postgres' ? 'PostgreSQL Native Queue' : 'BullMQ Runtime Adapter'}...`,
      `[${timestamp}] [STATUS: ACCEPTED] Task ${taskId} created (request accepted).`,
    ]);

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [WORKER] Handler picked up ${taskId}. State: ACTIVE.`,
        `[${new Date().toLocaleTimeString()}] [SSE STREAM] Progress reported: 45% (polling fallback ready)...`,
      ]);
    }, 600);

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [WORKBENCH] Evidence Passport created. Outcome achieved.`,
        `[${new Date().toLocaleTimeString()}] [STATUS: SUCCEEDED] Task ${taskId} completed. Guarded repair check passed.`,
      ]);
      setIsProcessing(false);
    }, 1400);
  };

  return (
    <div className="py-16 md:py-24 bg-slate-950 min-h-[88vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="max-w-3xl mb-8">
          <Badge variant="cyan" className="mb-3">
            v0.1.0-beta.21 • Interactive Simulator
          </Badge>
          <h1 className="text-4xl font-extrabold text-white tracking-tight sm:text-5xl">
            {t.playground.title}
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            {t.playground.subtitle}
          </p>
        </div>

        {/* Browser-Only Simulation Banner */}
        <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <span className="font-bold">Browser-Only Interactive Simulation:</span>{' '}
            {lang === 'en'
              ? 'This playground runs purely in your browser memory for UI evaluation. No actual PostgreSQL or Redis connection is established.'
              : 'Trải nghiệm này chạy hoàn toàn trong bộ nhớ trình duyệt của bạn. Không có kết nối thật tới cơ sở dữ liệu PostgreSQL hay Redis.'}
          </div>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Controls Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 space-y-5 shadow-xl">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-sky-400" />
                {lang === 'en' ? 'Task Dispatch Form' : 'Form Phát Task Mô phỏng'}
              </h2>

              {/* Engine Selector */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                  {lang === 'en' ? 'Select Execution Path' : 'Chọn Đường dẫn Thực thi'}
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <button
                    onClick={() => setEngine('postgres')}
                    className={`px-3 py-2 rounded-xl font-bold border transition-all flex items-center justify-center gap-2 ${
                      engine === 'postgres'
                        ? 'bg-sky-500/20 text-sky-400 border-sky-500/50 shadow'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    <Database className="w-3.5 h-3.5" />
                    PostgreSQL Native
                  </button>
                  <button
                    onClick={() => setEngine('bullmq')}
                    className={`px-3 py-2 rounded-xl font-bold border transition-all flex items-center justify-center gap-2 ${
                      engine === 'bullmq'
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/50 shadow'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    BullMQ Adapter
                  </button>
                </div>
              </div>

              {/* Task Name */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                  {t.playground.jobNameLabel}
                </label>
                <input
                  type="text"
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              {/* Payload Textarea with Strict Validation */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>{t.playground.payloadLabel}</span>
                  {jsonError && (
                    <span className="text-rose-400 text-[11px] font-semibold flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> Invalid JSON
                    </span>
                  )}
                </label>
                <textarea
                  rows={5}
                  value={payloadText}
                  onChange={(e) => handlePayloadChange(e.target.value)}
                  className={`w-full p-3 rounded-xl bg-slate-950 font-mono text-xs text-white focus:outline-none transition-colors ${
                    jsonError
                      ? 'border-2 border-rose-500 focus:border-rose-500 text-rose-200'
                      : 'border border-slate-800 focus:border-sky-500'
                  }`}
                />
                {jsonError && (
                  <p className="mt-1.5 text-xs text-rose-400 font-mono flex items-center gap-1">
                    ⚠️ Error: {jsonError}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                onClick={handleSimulate}
                disabled={isProcessing || !!jsonError || !taskName.trim()}
                variant="primary"
                className="w-full py-3"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                    Simulating Task Dispatch...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Play className="w-4 h-4 fill-current" />
                    {t.playground.enqueueButton}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Right Console Output Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs flex flex-col h-full min-h-[420px]">
              <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300 font-bold">
                  <Terminal className="w-4 h-4 text-sky-400" />
                  <span>{t.playground.statusTitle}</span>
                </div>
                <button
                  onClick={() =>
                    setLogs([`[INFO] Console reset. Engine: ${engine.toUpperCase()}.`])
                  }
                  className="text-[11px] text-slate-400 hover:text-white underline"
                >
                  Clear Console
                </button>
              </div>

              <div className="p-4 overflow-y-auto space-y-2 text-slate-300 font-mono flex-1 leading-relaxed">
                {logs.map((log, idx) => {
                  let colorClass = 'text-slate-300';
                  if (log.includes('[DISPATCH]')) colorClass = 'text-sky-400 font-bold';
                  if (log.includes('[ENGINE]')) colorClass = 'text-amber-400';
                  if (log.includes('[STATUS: ACCEPTED]')) colorClass = 'text-cyan-300';
                  if (log.includes('[WORKER]')) colorClass = 'text-indigo-400 font-bold';
                  if (log.includes('[SSE STREAM]')) colorClass = 'text-purple-400';
                  if (log.includes('[WORKBENCH]')) colorClass = 'text-emerald-300';
                  if (log.includes('[STATUS: SUCCEEDED]')) colorClass = 'text-emerald-400 font-bold';
                  if (log.includes('--------------------------------------------------')) colorClass = 'text-slate-700';

                  return (
                    <div key={idx} className={colorClass}>
                      {log}
                    </div>
                  );
                })}
              </div>

              <div className="px-4 py-2.5 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Simulation Ready
                </span>
                <span>@rhinoq/node v0.1.0-beta.21</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
