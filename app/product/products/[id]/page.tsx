export default function ProductDetail({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div>
      <h1>Product ID: {params.id}</h1>
    </div>
  );
}