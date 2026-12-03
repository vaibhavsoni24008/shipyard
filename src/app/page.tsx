import Link from "next/link";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main>
      <section className="catalog-heading">
        <p className="eyebrow">The summer collection</p>
        <h1>Objects for the everyday voyage.</h1>
        <p className="intro">
          Useful goods, quietly considered and made to travel from morning to
          evening.
        </p>
      </section>

      <section className="product-grid" aria-label="Product catalog">
        {products.map((product) => (
          <Link
            className="product-card"
            href={`/products/${product.id}`}
            key={product.id}
          >
            <div
              className="product-art"
              style={{ backgroundColor: product.accent }}
              aria-hidden="true"
            >
              <span>{product.icon}</span>
            </div>
            <div className="product-meta">
              <div>
                <p className="product-category">{product.category}</p>
                <h2>{product.name}</h2>
              </div>
              <p className="product-price">${product.price}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
