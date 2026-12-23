"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="mt-3 text-muted">Please try again.</p>
      <button type="button" onClick={reset} className="button mt-6 cursor-pointer">
        Try again
      </button>
    </main>
  );
}
