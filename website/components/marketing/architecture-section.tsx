'use client';

import React from 'react';
import { useTranslation } from '@/lib/i18n/context';
import { ArrowRight, Layers, Database, Cpu, Radio } from 'lucide-react';

const stepIcons = [
  <Layers className="w-5 h-5 text-sky-400" key="0" />,
  <Database className="w-5 h-5 text-cyan-400" key="1" />,
  <Cpu className="w-5 h-5 text-emerald-400" key="2" />,
  <Radio className="w-5 h-5 text-purple-400" key="3" />,
];

export function ArchitectureSection() {
  const { t } = useTranslation();

  return (
    <section id="architecture" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.architecture.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {t.architecture.subtitle}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {t.architecture.steps.map((step, idx) => (
            <div
              key={step.step}
              className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 flex flex-col gap-4 relative group hover:border-sky-500/40 hover:bg-slate-900 transition-all duration-300"
            >
              {/* Step indicator */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-black text-slate-400 group-hover:text-sky-400 transition-colors">
                  {step.step}
                </span>
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700">
                  {stepIcons[idx % stepIcons.length]}
                </div>
              </div>

              <h3 className="text-lg font-bold text-white">
                {step.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {step.description}
              </p>

              {idx < 3 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                  <ArrowRight className="w-6 h-6 text-slate-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
