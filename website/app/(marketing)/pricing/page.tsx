import React from 'react';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="py-20 bg-slate-950 min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-extrabold text-white">100% Free & Open Source</h1>
        <p className="mt-4 text-lg text-slate-300">RhinoQ is released under the permissive MIT License.</p>
        <div className="mt-8 p-8 rounded-2xl bg-slate-900 border border-slate-800 inline-block">
          <span className="text-5xl font-black text-sky-400">$0</span>
          <span className="text-slate-400 font-medium"> / forever</span>
          <p className="mt-4 text-sm text-slate-300 max-w-sm">Self-host on your own Redis infrastructure with zero licensing fees or limits.</p>
          <Link href="/docs" className="mt-6 inline-block px-6 py-3 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm hover:bg-sky-400 transition-colors">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
