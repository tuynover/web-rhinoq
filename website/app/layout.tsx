import type { Metadata } from 'next';
import './globals.css';
import { I18nProvider } from '@/lib/i18n/context';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://web-rhinoq.onrender.com'),
  title: 'RhinoQ — Durable Async Task Platform for Node.js, NestJS & Go',
  description:
    'Add durable Task state, progress, owner-scoped APIs, realtime delivery, Task Center and guarded recovery around long-running work.',
  keywords: [
    'RhinoQ',
    'Durable Async Task',
    'Background Job Platform',
    'Node.js Task API',
    'NestJS Background Jobs',
    'Go Task Queue',
    'PostgreSQL Native Queue',
    'BullMQ Adapter',
    'Task Center React UI',
    'Incident Flight Recorder',
    'Workbench',
  ],
  authors: [{ name: 'RhinoQ Dev Team', url: 'https://github.com/RhinoQDev/RhinoQ' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://web-rhinoq.onrender.com',
    title: 'RhinoQ — Durable Async Task Platform for Node.js, NestJS & Go',
    description:
      'Add durable Task state, progress, owner-scoped APIs, realtime delivery, Task Center and guarded recovery around long-running work.',
    siteName: 'RhinoQ',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RhinoQ — Durable Async Task Platform for Node.js, NestJS & Go',
    description:
      'Add durable Task state, progress, owner-scoped APIs, realtime delivery, Task Center and guarded recovery around long-running work.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased font-sans flex flex-col min-h-screen">
        <I18nProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </I18nProvider>
      </body>
    </html>
  );
}
