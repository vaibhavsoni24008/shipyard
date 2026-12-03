"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <section className="error-panel" role="alert">
        <p className="eyebrow">Something went adrift</p>
        <h1>We could not load Shipyard.</h1>
        <p>Please try loading the page again.</p>
        <button className="retry-button" type="button" onClick={reset}>
          Try again
        </button>
      </section>
    </main>
  );
}
