'use client'; // Error boundaries must be Client Components

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Captured by Next.js Error Boundary:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-6 text-center">
      <div className="w-16 h-16 mb-4 text-[#EF4444] rounded-full bg-[#EF4444]/10 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC] mb-2 font-display">System Interruption</h2>
      <p className="text-[#CBD5E1] max-w-md mb-6">
        We encountered an unexpected error while processing this request. Our systems have logged the failure.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-2.5 font-medium bg-[#334155] text-[#F8FAFC] hover:bg-[#1E293B] rounded-lg transition-colors border border-white/10"
      >
        Attempt Recovery
      </button>
    </div>
  );
}
