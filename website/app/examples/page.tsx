import React from 'react';

export default function ExamplesPage() {
  return (
    <div className="py-20 bg-slate-950 min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-white">Code Examples & Recipes</h1>
        <p className="mt-4 text-slate-300">Runnable-looking examples for common background processing use cases.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white">Delayed Email Notifications</h3>
            <p className="text-sm text-slate-400 mt-2">Schedule user onboarding emails 24 hours after signup.</p>
          </div>
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white">Parent-Child Batch Processing</h3>
            <p className="text-sm text-slate-400 mt-2">Fan-out 100 sub-tasks and notify parent on completion.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
