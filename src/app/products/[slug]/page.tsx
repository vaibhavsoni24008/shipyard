import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  return {
    title: product ? `${product.name} | Shipyard Goods` : "Product not found",
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <div className="detail-layout">
        <div
          className="detail-art"
          style={{ backgroundColor: product.accent }}
          aria-label={`${product.name} product preview`}
        >
          <span aria-hidden="true">{product.icon}</span>
        </div>

        <div className="detail-copy">
          <Link className="back-link" href="/">
            &larr; Back to catalog
          </Link>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-description">{product.description}</p>
          <ul className="detail-list">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <button className="shop-button" type="button">
            Add to bag
          </button>
        </div>
      </div>
    </main>
  );
}
