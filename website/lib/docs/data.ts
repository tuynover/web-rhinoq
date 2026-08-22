export interface DocArticle {
  id: string;
  category: 'overview' | 'getting-started' | 'concepts' | 'guides' | 'api' | 'examples';
  title: { en: string; vi: string };
  description: { en: string; vi: string };
  content: {
    en: {
      sections: {
        heading: string;
        text: string;
        code?: string;
      }[];
    };
    vi: {
      sections: {
        heading: string;
        text: string;
        code?: string;
      }[];
    };
  };
}

export const docArticles: DocArticle[] = [
  // OVERVIEW
  {
    id: 'introduction',
    category: 'overview',
    title: { en: 'Introduction to RhinoQ', vi: 'Giới thiệu về RhinoQ' },
    description: {
      en: 'RhinoQ is a Durable Async Task Platform for Node.js, NestJS, and Go (v0.1.0-beta.21).',
      vi: 'RhinoQ là nền tảng Durable Async Task cho Node.js, NestJS và Go (v0.1.0-beta.21).',
    },
    content: {
      en: {
        sections: [
          {
            heading: 'The Core Product Problem',
            text: 'Technical completion is not the same as business success.\n\nA background worker can return HTTP 200 while a provider response is lost, an output PDF file is missing, or a database row is still incorrect. RhinoQ keeps those states separate, preserves verifiable evidence, and gives operators a guarded path to investigate and repair.',
            code: 'npm install @rhinoq/node@next pg',
          },
          {
            heading: 'What RhinoQ Supplies vs What You Keep',
            text: '• Application Retains: Business handlers, authentication, tenant identity, provider credentials, and business outcome rules.\n• RhinoQ Supplies: Durable Task & Execution lifecycle, owner-scoped Task API, Task Center React UI, SSE stream with polling fallback, Workbench operator console, and guarded repair.',
          },
        ],
      },
      vi: {
        sections: [
          {
            heading: 'Vấn đề Cốt lõi Sản phẩm Giải quyết',
            text: 'Hoàn thành về kỹ thuật không đồng nghĩa với thành công về nghiệp vụ.\n\nMột worker có thể trả về HTTP 200 trong khi phản hồi từ nhà cung cấp bị mất, file PDF đầu ra không tồn tại, hoặc dữ liệu nghiệp vụ bị sai. RhinoQ tách biệt các trạng thái này, lưu trữ bằng chứng kiểm chứng và cung cấp quy trình sửa chữa có kiểm soát cho nhà vận hành.',
            code: 'npm install @rhinoq/node@next pg',
          },
          {
            heading: 'Ứng dụng Giữ lại gì vs RhinoQ Cung cấp gì',
            text: '• Ứng dụng giữ lại: Logic nghiệp vụ, handler, xác thực, định danh tenant, credential nhà cung cấp và quy tắc nghiệp vụ.\n• RhinoQ cung cấp: Vòng đời Task & Execution bền vững, API Task theo owner, Task Center React UI, stream SSE có polling fallback, console vận hành Workbench và sửa chữa có kiểm soát.',
          },
        ],
      },
    },
  },
  {
    id: 'execution-paths',
    category: 'overview',
    title: { en: 'Execution Paths', vi: 'Các Đường dẫn Thực thi' },
    description: {
      en: 'Choose between Native PostgreSQL queue, BullMQ adoption, or Portable Manual Runtime adapter.',
      vi: 'Lựa chọn giữa PostgreSQL queue native, tích hợp BullMQ hoặc Adapter manual linh hoạt.',
    },
    content: {
      en: {
        sections: [
          {
            heading: '1. Existing BullMQ Adoption Path',
            text: 'If your application already uses BullMQ, RhinoQ wraps around your existing Redis queue and worker without mutating your Redis data structure.',
            code: `import {
  createBullMQIntegration
} from '@rhinoq/node/bullmq';

const adapter = createBullMQIntegration({
  queue,
  queueEvents
});`,
          },
          {
            heading: '2. Native PostgreSQL Queue Path',
            text: 'Enqueue, claim, lease, retry, and cancellation directly in PostgreSQL with Go authoritative worker runtime.',
            code: `import { PostgresProducer } from '@rhinoq/node';

const producer = new PostgresProducer({ pool });`,
          },
        ],
      },
      vi: {
        sections: [
          {
            heading: '1. Đường dẫn Tích hợp BullMQ Hiện có',
            text: 'Nếu ứng dụng của bạn đã dùng BullMQ, RhinoQ bao bọc xung quanh queue và worker Redis hiện có mà không làm biến đổi dữ liệu Redis.',
            code: `import {
  createBullMQIntegration
} from '@rhinoq/node/bullmq';

const adapter = createBullMQIntegration({
  queue,
  queueEvents
});`,
          },
          {
            heading: '2. Đường dẫn PostgreSQL Queue Native',
            text: 'Enqueue, claim, lease, retry và hủy trực tiếp trong PostgreSQL với runtime worker Go.',
            code: `import { PostgresProducer } from '@rhinoq/node';

const producer = new PostgresProducer({ pool });`,
          },
        ],
      },
    },
  },

  // GETTING STARTED
  {
    id: 'quickstart',
    category: 'getting-started',
    title: { en: 'Quickstart Guide', vi: 'Hướng dẫn Nhanh (Quickstart)' },
    description: {
      en: 'Install @rhinoq/node@next pg, define a typed RhinoQ application, and dispatch your first Task.',
      vi: 'Cài đặt @rhinoq/node@next pg, định nghĩa ứng dụng RhinoQ chuẩn type và phát Task đầu tiên.',
    },
    content: {
      en: {
        sections: [
          {
            heading: '1. Install Package',
            text: 'Install canonical Node.js package and PostgreSQL driver:',
            code: 'npm install @rhinoq/node@next pg',
          },
          {
            heading: '2. Define Typed Application',
            text: 'Use defineRhinoQApplication() to define tasks and handlers:',
            code: `import {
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
        await context.progress(50);
        return {
          url: 'https://cdn.example.com/report.pdf'
        };
      },
    }),
  }),
});`,
          },
        ],
      },
      vi: {
        sections: [
          {
            heading: '1. Cài đặt thư viện',
            text: 'Cài đặt package Node.js chuẩn và driver PostgreSQL:',
            code: 'npm install @rhinoq/node@next pg',
          },
          {
            heading: '2. Định nghĩa Ứng dụng Type-Safe',
            text: 'Dùng defineRhinoQApplication() để định nghĩa task và handler:',
            code: `import {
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
        await context.progress(50);
        return {
          url: 'https://cdn.example.com/report.pdf'
        };
      },
    }),
  }),
});`,
          },
        ],
      },
    },
  },

  // CONCEPTS
  {
    id: 'safety-semantics',
    category: 'concepts',
    title: { en: 'Safety Semantics & Guarded Repair', vi: 'Quy tắc An toàn & Sửa chữa Có kiểm soát' },
    description: {
      en: 'Understand request accepted, effect confirmed, outcome achieved, and uncertain states.',
      vi: 'Hiểu rõ các trạng thái request accepted, effect confirmed, outcome achieved và uncertain.',
    },
    content: {
      en: {
        sections: [
          {
            heading: 'Safety Status Definitions',
            text: '• request accepted: Provider received the request\n• effect confirmed: Evidence confirms external effect completed\n• outcome achieved: Business domain invariant is satisfied\n• uncertain: Insufficient evidence; fail-closed without blind retries',
            code: 'preview → separate approval → fresh precondition → idempotent callback → post-check',
          },
        ],
      },
      vi: {
        sections: [
          {
            heading: 'Định nghĩa Trạng thái An toàn',
            text: '• request accepted: Nhà cung cấp đã nhận yêu cầu\n• effect confirmed: Bằng chứng xác nhận tác dụng phụ bên ngoài hoàn tất\n• outcome achieved: Quy tắc nghiệp vụ được thỏa mãn\n• uncertain: Chưa đủ bằng chứng; xử lý an toàn fail-closed không thử lại mù',
            code: 'preview → phê duyệt → kiểm tra lại điều kiện → callback idempotent → kiểm tra lại',
          },
        ],
      },
    },
  },
  {
    id: 'production-readiness',
    category: 'concepts',
    title: { en: 'Production Readiness & Limitations', vi: 'Mức độ Sẵn sàng & Giới hạn' },
    description: {
      en: 'Review public beta warnings, tenant isolation boundaries, and production checklist.',
      vi: 'Xem xét cảnh báo public beta, ranh giới cô lập tenant và danh mục kiểm tra sản xuất.',
    },
    content: {
      en: {
        sections: [
          {
            heading: 'Public Beta Warning',
            text: 'RhinoQ is a public beta for evaluation and controlled pilots. It does not claim a production SLA.\n\nLimitations:\n• Python, Java, and .NET SDKs are not implemented\n• Multi-node notification scheduler is in development\n• Local benchmarks do not represent production capacity claims',
          },
        ],
      },
      vi: {
        sections: [
          {
            heading: 'Cảnh báo Public Beta',
            text: 'RhinoQ là bản public beta phục vụ đánh giá và thử nghiệm có kiểm soát. Không cam kết SLA sản xuất.\n\nGiới hạn:\n• SDK Python, Java và .NET chưa được triển khai\n• Lập lịch thông báo đa node đang được hoàn thiện\n• Benchmark local không đại diện cho năng lực sản xuất thực tế',
          },
        ],
      },
    },
  },
];
