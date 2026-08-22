'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/lib/i18n/context';
import { Badge } from '@/components/ui/badge';
import { CodeBlock } from '@/components/ui/code-block';
import { Code2, Terminal, Layers } from 'lucide-react';

export function CodeExampleSection() {
  const { t, lang } = useTranslation();
  const [activeTab, setActiveTab] = useState<'typed' | 'manual' | 'bullmq'>('typed');

  const examples = {
    typed: `import {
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
      run: async ({ reportId }, context) => {
        await context.progress(25);
        const url = await generateReportPdf(reportId);
        await context.progress(100);
        return { reportUrl: url };
      },
    }),
  }),
});

const application = await rhinoq.start({
  pool,
  ownerFromNodeRequest: (req) =>
    req.headers['x-user-id'],
});

await application.tasks.exportReport.dispatch({
  id: 'rep_4891',
  ownerId: user.id,
  payload: { reportId: 'report_88192' },
});`,

    manual: `import {
  createManualRuntimeAdapter,
  createRhinoQApp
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
});`,

    bullmq: `import {
  createBullMQIntegration,
  createRhinoQApp
} from '@rhinoq/node';
import { Queue, QueueEvents } from 'bullmq';

const queue = new Queue('emails', {
  connection: redisConfig
});
const queueEvents = new QueueEvents('emails', {
  connection: redisConfig
});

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
  };

  return (
    <section id="examples" className="py-16 md:py-24 bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <Badge variant="cyan" className="gap-1.5">
            <Code2 className="w-3.5 h-3.5" />
            {t.codeExamples.title}
          </Badge>
          <p className="text-base text-slate-300">
            {t.codeExamples.subtitle}
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 font-mono text-xs max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveTab('typed')}
              className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'typed'
                  ? 'bg-sky-500 text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              defineRhinoQApplication.ts
            </button>
            <button
              onClick={() => setActiveTab('manual')}
              className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'manual'
                  ? 'bg-sky-500 text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              createManualRuntimeAdapter.ts
            </button>
            <button
              onClick={() => setActiveTab('bullmq')}
              className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'bullmq'
                  ? 'bg-sky-500 text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              createBullMQIntegration.ts
            </button>
          </div>
        </div>

        {/* Code Output Box */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden shadow-2xl">
          <CodeBlock
            code={examples[activeTab]}
            language="typescript"
            filename={`${activeTab === 'typed' ? 'defineRhinoQApplication.ts' : activeTab === 'manual' ? 'createManualRuntimeAdapter.ts' : 'createBullMQIntegration.ts'}`}
          />
        </div>
      </div>
    </section>
  );
}
