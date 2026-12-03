"use client";

import dynamic from "next/dynamic";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <div className="reviews-loading" aria-live="polite">
      Loading customer reviews...
    </div>
  ),
});

export default function LazyReviews({
  productName,
}: {
  productName: string;
}) {
  return <Reviews productName={productName} />;
}
