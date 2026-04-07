'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0B1120] text-[#F8FAFC] font-sans antialiased">
        <div className="flex flex-col flex-1 min-h-screen items-center justify-center p-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#EF4444] mb-2">Critical System Failure</h2>
          <p className="text-[#CBD5E1] max-w-md mb-6">
            A catastrophic error occurred at the layout level.
          </p>
          <button
            onClick={() => reset()}
            className="px-6 py-2 border border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg transition-colors"
          >
            Hard Reload
          </button>
        </div>
      </body>
    </html>
  );
}
