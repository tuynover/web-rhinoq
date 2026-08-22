import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Code Examples & Integration Recipes',
  description: 'Runnable code snippets and integration recipes for delayed jobs, exponential retries, and parent-child workflows.',
});

export default function ExamplesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
