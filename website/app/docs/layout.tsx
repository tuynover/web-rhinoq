import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Documentation',
  description: 'Comprehensive guides, quickstart tutorials, and core concepts for RhinoQ Redis message queue.',
});

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
