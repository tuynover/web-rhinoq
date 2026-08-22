import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-24 bg-slate-950 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <h2 className="text-4xl font-extrabold text-white">404 - Page Not Found</h2>
      <p className="mt-3 text-slate-400">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="mt-6 px-5 py-2.5 rounded-lg bg-sky-500 text-slate-950 font-bold text-sm hover:bg-sky-400 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
