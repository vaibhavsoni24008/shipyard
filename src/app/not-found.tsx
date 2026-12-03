import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section className="not-found-panel">
        <p className="eyebrow">404</p>
        <h1>This page is not in the harbor.</h1>
        <p>The page you requested could not be found.</p>
        <Link className="back-link" href="/">
          &larr; Back to catalog
        </Link>
      </section>
    </main>
  );
}
