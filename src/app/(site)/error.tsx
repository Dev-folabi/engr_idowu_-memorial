"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="simple-page">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="h-section">We couldn’t load this page.</h1>
      <p>Please check your connection and try again.</p>
      <button className="btn btn-royal" onClick={reset}>Try again</button>
    </div>
  );
}
