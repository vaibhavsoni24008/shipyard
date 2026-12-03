export default function Loading() {
  return (
    <main aria-busy="true" aria-label="Loading Shipyard Goods">
      <section className="catalog-heading">
        <p className="eyebrow">Loading the collection</p>
        <h1>Objects for the everyday voyage.</h1>
      </section>
      <div className="loading-grid" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="loading-card" key={index} />
        ))}
      </div>
    </main>
  );
}
