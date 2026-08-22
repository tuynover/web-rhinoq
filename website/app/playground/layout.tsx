import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Interactive Job Playground',
  description: 'Simulate enqueuing background tasks and inspect real-time worker console output in your browser with RhinoQ.',
});

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
