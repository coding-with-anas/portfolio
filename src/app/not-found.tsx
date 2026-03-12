// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-white text-black px-6">
      <h1 className="text-[15vw] font-bold leading-none tracking-tighter">404</h1>
      <p className="text-secondary uppercase tracking-widest text-sm mb-8">Page Not Found</p>
      <Link href="/" className="px-8 py-3 bg-black text-white text-sm hover:bg-primary transition-colors">
        Back to Home
      </Link>
    </div>
  );
}