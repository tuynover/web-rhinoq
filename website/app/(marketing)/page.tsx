import React from 'react';
import { HeroSection } from '@/components/marketing/hero-section';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { CodeComparisonSection } from '@/components/marketing/code-comparison-section';
import { ArchitectureSection } from '@/components/marketing/architecture-section';
import { CodeExampleSection } from '@/components/marketing/code-example-section';
import { CtaSection } from '@/components/marketing/cta-section';

export default function MarketingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeatureGrid />
      <CodeComparisonSection />
      <ArchitectureSection />
      <CodeExampleSection />
      <CtaSection />
    </div>
  );
}
