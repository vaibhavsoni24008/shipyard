import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getProduct, products } from "@/data/products";
import LazyReviews from "@/components/LazyReviews";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  return {
    title: product ? `${product.name} | Shipyard Goods` : "Product not found",
    description: product
      ? product.description
      : "This Shipyard Goods product could not be found.",
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[id]">) {
  const { id } = await params;
  const product = getProduct(id);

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
          <Image
            src={product.image}
            alt={`${product.name} product image`}
            width={640}
            height={800}
            sizes="(max-width: 900px) 92vw, 48vw"
            priority
          />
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
          <LazyReviews productName={product.name} />
        </div>
      </div>
    </main>
  );
}
