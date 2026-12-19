
"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container">
      <h1>Something went wrong</h1>

      <p>Unable to load the dashboard.</p>

      <button onClick={reset}>
        Try Again
      </button>
    </main>
  );
}