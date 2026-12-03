import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shipyard Goods | Everyday Objects",
  description: "Explore useful, considered goods for everyday travel.",
};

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
        {products.map((product, index) => (
          <Link
            className="product-card"
            href={`/products/${product.id}`}
            key={product.id}
          >
            <div className="product-art" style={{ backgroundColor: product.accent }}>
              <Image
                src={product.image}
                alt={`${product.name} product image`}
                width={640}
                height={800}
                sizes="(max-width: 560px) 50vw, (max-width: 900px) 42vw, 280px"
                priority={index === 0}
              />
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
