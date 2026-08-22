'use client';

import React from 'react';
import { useTranslation } from '@/lib/i18n/context';
import { Card } from '@/components/ui/card';
import { Zap, Clock, RefreshCw, GitFork, Gauge, Eye } from 'lucide-react';

const icons = [
  <Zap className="w-6 h-6 text-sky-400" key="0" />,
  <Clock className="w-6 h-6 text-cyan-400" key="1" />,
  <RefreshCw className="w-6 h-6 text-emerald-400" key="2" />,
  <GitFork className="w-6 h-6 text-indigo-400" key="3" />,
  <Gauge className="w-6 h-6 text-amber-400" key="4" />,
  <Eye className="w-6 h-6 text-purple-400" key="5" />,
];

export function FeatureGrid() {
  const { t } = useTranslation();

  return (
    <section id="features" className="py-20 md:py-28 bg-slate-950/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.features.sectionTitle}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {t.features.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.features.grid.map((feature, idx) => (
            <Card key={feature.id} className="flex flex-col gap-4 relative overflow-hidden group">
              <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center group-hover:border-sky-500/40 group-hover:bg-slate-800 transition-colors">
                {icons[idx % icons.length]}
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                {feature.title}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
