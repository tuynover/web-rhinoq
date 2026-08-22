import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Pricing & MIT License',
  description: 'RhinoQ is 100% free and open-source software under the MIT License with zero self-hosting fees.',
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
