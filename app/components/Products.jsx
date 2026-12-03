import Product from "./Product.jsx";

export default function Products({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {products.map((product) => (
        <div key={product.id} className="h-full">
          <Product product={product} />
        </div>
      ))}
    </div>
  );
}