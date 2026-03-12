// app/loading.tsx
export default function Loading() {
  return (
    <div className="fixed inset-0 bg-white z-[999] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-[2px] bg-black animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.3em] font-light">Loading Experience</span>
      </div>
    </div>
  );
}