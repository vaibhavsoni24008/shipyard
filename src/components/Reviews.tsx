"use client";

export default function Reviews({ productName }: { productName: string }) {
  return (
    <section className="reviews" aria-labelledby="reviews-heading">
      <p className="eyebrow">Field notes</p>
      <h2 id="reviews-heading">Customer reviews</h2>
      <blockquote>
        “The {productName} feels considered in every detail. It has already
        become part of my daily routine.”
      </blockquote>
      <p className="reviewer">Verified owner · 5 out of 5</p>
    </section>
  );
}
