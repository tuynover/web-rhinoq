'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/lib/i18n/context';
import { Badge } from '@/components/ui/badge';
import { CodeBlock } from '@/components/ui/code-block';
import {
  Box,
  ChevronRight,
  Search,
  Code2,
  ArrowRight,
  ArrowLeft,
  Activity,
  Layers,
  Terminal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ApiExportDetail {
  id: string;
  name: string;
  modulePath: string;
  category: string;
  desc: { en: string; vi: string };
  signature: string;
  params: { name: string; type: string; desc: { en: string; vi: string } }[];
  methods: { name: string; signature: string; desc: { en: string; vi: string } }[];
  codeExample: string;
}

const apiExportsData: ApiExportDetail[] = [
  {
    id: 'define-rhinoq-application',
    name: 'defineRhinoQApplication',
    modulePath: '@rhinoq/node',
    category: 'Application Builder',
    desc: {
      en: 'Type-safe factory function for defining application profiles, task schemas, and task handlers.',
      vi: 'Hàm định nghĩa type-safe cho profile ứng dụng, task schema và handler xử lý.',
    },
    signature: 'defineRhinoQApplication(\n  options: RhinoQApplicationConfig\n): RhinoQAppDefinition',
    params: [
      {
        name: 'options.profile',
        type: 'ProfileConfig',
        desc: {
          en: 'Profile configuration specifying application name and runtime adapters.',
          vi: 'Cấu hình profile chỉ định tên ứng dụng và các adapter runtime.',
        },
      },
      {
        name: 'options.tasks',
        type: '(taskBuilder: TaskBuilder) => TaskMap',
        desc: {
          en: 'Function defining task schemas, names, and async run handlers.',
          vi: 'Hàm định nghĩa schema task, tên task và handler xử lý bất đồng bộ.',
        },
      },
    ],
    methods: [
      {
        name: 'application.start(config)',
        signature: 'start(\n  options: StartOptions\n): Promise<StartedRhinoQApplication>',
        desc: {
          en: 'Starts the RhinoQ application with PostgreSQL pool, request authentication, and HTTP routes.',
          vi: 'Khởi chạy ứng dụng RhinoQ với PostgreSQL pool, xác thực request và HTTP routes.',
        },
      },
      {
        name: 'application.tasks[taskName].dispatch(payload)',
        signature: 'dispatch(args: {\n  id: string;\n  ownerId: string;\n  payload: T;\n}): Promise<TaskResult>',
        desc: {
          en: 'Dispatches a typed task with owner identity and payload.',
          vi: 'Phát một task chuẩn type với định danh owner và payload.',
        },
      },
    ],
    codeExample: `import {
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
        generateReport(
          reportId,
          context.progress
        ),
    }),
  }),
});`,
  },
  {
    id: 'create-rhinoq-app',
    name: 'createRhinoQApp',
    modulePath: '@rhinoq/node',
    category: 'Core Runtime',
    desc: {
      en: 'Main runtime factory to instantiate a full RhinoQ application instance with adapters.',
      vi: 'Hàm khởi tạo chính để tạo đối tượng ứng dụng RhinoQ toàn diện với các adapter.',
    },
    signature: 'createRhinoQApp(\n  options: CreateAppOptions\n): Promise<RhinoQAppInstance>',
    params: [
      {
        name: 'options.pool',
        type: 'pg.Pool',
        desc: {
          en: 'PostgreSQL connection pool instance for Task state storage.',
          vi: 'Đối tượng PostgreSQL pool cho lưu trữ trạng thái Task.',
        },
      },
      {
        name: 'options.adapters',
        type: 'RuntimeAdapter[]',
        desc: {
          en: 'Array of runtime adapters (PostgreSQL native, BullMQ, or manual adapters).',
          vi: 'Mảng các adapter runtime (PostgreSQL native, BullMQ, hoặc manual adapter).',
        },
      },
      {
        name: 'options.ownerFromNodeRequest',
        type: '(req: IncomingMessage) => string',
        desc: {
          en: 'Callback to extract authenticated owner ID from incoming HTTP requests.',
          vi: 'Callback trích xuất ID owner từ HTTP request đã xác thực.',
        },
      },
    ],
    methods: [
      {
        name: 'app.http(options)',
        signature: 'http(\n  options: HttpConfig\n): HttpRouteHandler',
        desc: {
          en: 'Configures owner SSE/polling routes and operator Workbench endpoints.',
          vi: 'Cấu hình các route SSE/polling cho owner và endpoint Workbench cho operator.',
        },
      },
    ],
    codeExample: `import {
  createRhinoQApp,
  createManualRuntimeAdapter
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
});`,
  },
  {
    id: 'create-bullmq-integration',
    name: 'createBullMQIntegration',
    modulePath: '@rhinoq/node/bullmq',
    category: 'BullMQ Adapter',
    desc: {
      en: 'Runtime adapter for integrating RhinoQ Task API & Workbench with existing BullMQ queues.',
      vi: 'Adapter runtime giúp tích hợp RhinoQ Task API & Workbench với các hàng đợi BullMQ hiện có.',
    },
    signature: 'createBullMQIntegration(\n  options: BullMQIntegrationOptions\n): RuntimeAdapter',
    params: [
      {
        name: 'options.queue',
        type: 'BullMQ.Queue',
        desc: {
          en: 'Existing BullMQ Queue instance.',
          vi: 'Đối tượng BullMQ Queue hiện có của ứng dụng.',
        },
      },
      {
        name: 'options.queueEvents',
        type: 'BullMQ.QueueEvents',
        desc: {
          en: 'Existing BullMQ QueueEvents instance for progress aggregation.',
          vi: 'Đối tượng BullMQ QueueEvents hiện có để tổng hợp tiến độ.',
        },
      },
    ],
    methods: [
      {
        name: 'adapter.getUnderlyingQueue()',
        signature: 'getUnderlyingQueue(): BullMQ.Queue',
        desc: {
          en: 'Returns underlying BullMQ Queue for advanced configuration.',
          vi: 'Trả về BullMQ Queue bên dưới để cấu hình nâng cao.',
        },
      },
    ],
    codeExample: `import {
  createBullMQIntegration
} from '@rhinoq/node/bullmq';
import { Queue, QueueEvents } from 'bullmq';

const bullmqAdapter = createBullMQIntegration({
  queue: new Queue('reports', { connection }),
  queueEvents: new QueueEvents('reports', { connection }),
});`,
  },
  {
    id: 'postgres-producer',
    name: 'PostgresProducer',
    modulePath: '@rhinoq/node',
    category: 'PostgreSQL Native',
    desc: {
      en: 'Native PostgreSQL task producer for zero-Redis task enqueueing.',
      vi: 'Producer phát task vào PostgreSQL native cho hệ thống không dùng Redis.',
    },
    signature: 'new PostgresProducer(\n  options: PostgresProducerOptions\n)',
    params: [
      {
        name: 'options.pool',
        type: 'pg.Pool',
        desc: {
          en: 'PostgreSQL connection pool.',
          vi: 'Pool kết nối PostgreSQL.',
        },
      },
    ],
    methods: [
      {
        name: 'producer.enqueueTask(task)',
        signature: 'enqueueTask(\n  task: TaskEnqueueInput\n): Promise<EnqueueResult>',
        desc: {
          en: 'Enqueues a task into native PostgreSQL tables for Go authoritative worker processing.',
          vi: 'Đưa task vào bảng PostgreSQL native để worker Go thực thi.',
        },
      },
    ],
    codeExample: `import { PostgresProducer } from '@rhinoq/node';

const producer = new PostgresProducer({ pool });
await producer.enqueueTask({
  type: 'export.csv',
  payload: { table: 'orders' },
});`,
  },
  {
    id: 'create-rhinoq-components',
    name: 'createRhinoQComponents',
    modulePath: '@rhinoq/node/react',
    category: 'React UI',
    desc: {
      en: 'React UI components factory providing Task Center and progress widgets.',
      vi: 'Hàm tạo component React UI cung cấp Task Center và widget tiến độ.',
    },
    signature: 'createRhinoQComponents(\n  options: ReactComponentsConfig\n): RhinoQReactComponents',
    params: [
      {
        name: 'options.apiBaseUrl',
        type: 'string',
        desc: {
          en: 'Base HTTP URL for owner Task API endpoints.',
          vi: 'URL HTTP cơ sở cho các endpoint Task API của owner.',
        },
      },
    ],
    methods: [
      {
        name: '<TaskCenter />',
        signature: '<TaskCenter ownerId={currentUserId} />',
        desc: {
          en: 'React component rendering end-user Task Center with SSE progress updates.',
          vi: 'Component React hiển thị Task Center cho người dùng với cập nhật SSE.',
        },
      },
    ],
    codeExample: `import {
  createRhinoQComponents
} from '@rhinoq/node/react';

const { TaskCenter } = createRhinoQComponents({
  apiBaseUrl: '/api/rhinoq'
});

export function UserDashboard({ userId }) {
  return <TaskCenter ownerId={userId} />;
}`,
  },
];

export default function ApiReferencePage() {
  const { lang } = useTranslation();
  const [activeId, setActiveId] = useState<string>('define-rhinoq-application');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Sync state with URL query parameters for deep linking
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const classParam = params.get('class');
      if (classParam && apiExportsData.some((a) => a.id === classParam)) {
        setActiveId(classParam);
      }
    }
  }, []);

  const handleSelectApi = (id: string) => {
    setActiveId(id);
    setMobileDrawerOpen(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('class', id);
      window.history.replaceState({}, '', url.toString());
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeApi: ApiExportDetail =
    apiExportsData.find((a) => a.id === activeId) || apiExportsData[0];

  const filteredApis = apiExportsData.filter((api) => {
    const q = searchQuery.toLowerCase();
    return (
      api.name.toLowerCase().includes(q) ||
      api.modulePath.toLowerCase().includes(q) ||
      api.desc[lang].toLowerCase().includes(q)
    );
  });

  const activeIndex = apiExportsData.findIndex((a) => a.id === activeApi.id);
  const prevApi = activeIndex > 0 ? apiExportsData[activeIndex - 1] : null;
  const nextApi =
    activeIndex < apiExportsData.length - 1 ? apiExportsData[activeIndex + 1] : null;

  return (
    <div className="py-6 md:py-10 bg-slate-950 min-h-[92vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Collapsible Navigation Bar */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-bold font-mono flex items-center justify-between shadow-md"
          >
            <span className="flex items-center gap-2 truncate pr-2">
              <Box className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Export: <span className="text-sky-400 font-mono">{activeApi.name}</span></span>
            </span>
            {mobileDrawerOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            )}
          </button>
        </div>

        {/* Dedicated 2-Column API Reader Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Sidebar */}
          <aside
            className={`lg:col-span-3 rounded-2xl bg-slate-900/90 border border-slate-800/90 p-4 sticky top-20 backdrop-blur-md shadow-xl max-h-[85vh] overflow-y-auto ${
              mobileDrawerOpen ? 'block mb-6 lg:mb-0' : 'hidden lg:block'
            }`}
          >
            {/* Sidebar Search Bar */}
            <div className="relative mb-4">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={lang === 'en' ? 'Search API exports...' : 'Tìm kiếm API exports...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 px-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <Box className="w-4 h-4 text-sky-400" />
                <span>API Reference</span>
              </div>

              <ul className="space-y-1 pl-2 border-l border-slate-800/80 ml-2">
                {filteredApis.map((api) => {
                  const isActive = api.id === activeApi.id;
                  return (
                    <li key={api.id}>
                      <button
                        onClick={() => handleSelectApi(api.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all flex items-center justify-between group ${
                          isActive
                            ? 'bg-sky-500/15 text-sky-400 font-bold border border-sky-500/30'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                        }`}
                      >
                        <span className="font-mono text-xs truncate">{api.name}</span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                            isActive
                              ? 'text-sky-400 translate-x-0.5'
                              : 'text-slate-600 group-hover:text-slate-400'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Right Main Article Content Area */}
          <main className="lg:col-span-9 rounded-2xl bg-slate-900/60 border border-slate-800/80 p-5 sm:p-8 md:p-10 backdrop-blur-md shadow-2xl space-y-8">
            {/* API Class Top Meta */}
            <div className="space-y-3 pb-6 border-b border-slate-800/80">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <Badge variant="cyan" className="uppercase font-mono text-[10px]">
                  {activeApi.category}
                </Badge>
                <span className="text-[11px] sm:text-xs font-mono text-sky-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800 truncate">
                  {activeApi.modulePath}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-slate-400">
                  v0.1.0-beta.21
                </span>
              </div>

              <h1 className="text-xl sm:text-3xl font-mono font-black text-white tracking-tight flex items-center gap-3 break-all">
                <Box className="w-6 h-6 sm:w-7 sm:h-7 text-sky-400 shrink-0" />
                <span className="break-all">{activeApi.name}</span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80">
                {activeApi.desc[lang]}
              </p>
            </div>

            {/* Constructor / Function Signature Section */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase font-bold text-sky-400 tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 shrink-0" /> Function Signature
              </h2>
              <CodeBlock
                code={activeApi.signature}
                language="typescript"
                showCopy={false}
              />
            </div>

            {/* Parameters Table Section (Mobile Responsive) */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase font-bold text-sky-400 tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 shrink-0" /> Options & Parameters
              </h2>
              <div className="rounded-xl border border-slate-800 overflow-x-auto text-xs">
                <div className="min-w-[480px]">
                  <div className="grid grid-cols-12 bg-slate-950 p-3 font-bold text-slate-400 border-b border-slate-800">
                    <div className="col-span-4 font-mono">Param</div>
                    <div className="col-span-3 font-mono">Type</div>
                    <div className="col-span-5 font-mono">Description</div>
                  </div>
                  {activeApi.params.map((p, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-12 p-3 border-b border-slate-800/60 items-center bg-slate-900/40"
                    >
                      <div className="col-span-4 font-mono text-sky-400 font-bold truncate pr-2">{p.name}</div>
                      <div className="col-span-3 font-mono text-amber-400 truncate pr-2">{p.type}</div>
                      <div className="col-span-5 text-slate-300 leading-relaxed">{p.desc[lang]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Methods Section */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono uppercase font-bold text-sky-400 tracking-wider flex items-center gap-2">
                <Code2 className="w-4 h-4 shrink-0" />
                {lang === 'en' ? 'Methods & Invocation' : 'Phương thức & Cách gọi'}
              </h2>
              <div className="space-y-4">
                {activeApi.methods.map((m, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2.5 shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-2 break-all">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        {m.name}
                      </span>
                    </div>
                    <CodeBlock
                      code={m.signature}
                      language="typescript"
                      showCopy={false}
                    />
                    <p className="text-xs text-slate-300 pt-1 leading-relaxed">{m.desc[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Example Usage Section */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase font-bold text-sky-400 tracking-wider flex items-center gap-2">
                <Activity className="w-4 h-4 shrink-0" /> Example Usage
              </h2>
              <CodeBlock code={activeApi.codeExample} language="typescript" filename={`${activeApi.name}.example.ts`} />
            </div>

            {/* Compact Next / Previous API Navigation (Mobile Responsive) */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              {prevApi ? (
                <button
                  onClick={() => handleSelectApi(prevApi.id)}
                  className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition-all text-xs font-medium group"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 group-hover:-translate-x-0.5 transition-transform shrink-0" />
                  <span className="text-[11px] text-slate-500 font-mono shrink-0">
                    {lang === 'en' ? 'Prev Export:' : 'API trước:'}
                  </span>
                  <span className="font-mono font-bold text-slate-300 group-hover:text-sky-400 truncate max-w-[180px]">
                    {prevApi.name}
                  </span>
                </button>
              ) : <div />}

              {nextApi && (
                <button
                  onClick={() => handleSelectApi(nextApi.id)}
                  className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-end gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition-all text-xs font-medium group"
                >
                  <span className="text-[11px] text-slate-500 font-mono shrink-0">
                    {lang === 'en' ? 'Next Export:' : 'API tiếp:'}
                  </span>
                  <span className="font-mono font-bold text-slate-300 group-hover:text-sky-400 truncate max-w-[180px]">
                    {nextApi.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </button>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
