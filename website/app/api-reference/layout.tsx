import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'API Reference',
  description: 'Complete class signatures, methods, properties, and parameters for Queue, Worker, QueueEvents, and FlowProducer.',
});

export default function ApiReferenceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
