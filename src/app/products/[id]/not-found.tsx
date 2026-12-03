import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main>
      <section className="catalog-heading">
        <p className="eyebrow">404</p>
        <h1>We could not find that product.</h1>
        <Link className="back-link" href="/">
          &larr; Back to catalog
        </Link>
      </section>
    </main>
  );
}
