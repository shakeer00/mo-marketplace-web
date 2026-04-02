export default function ProductsPage() {
  const products = [
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
  ];

  return (
    <div>
      <h1>Products</h1>
      {products.map((p) => (
        <div key={p.id}>
          <a href={`/products/${p.id}`}>{p.name}</a>
        </div>
      ))}
    </div>
  );
}