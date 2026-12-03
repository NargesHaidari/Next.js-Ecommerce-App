import { Suspense } from "react";
import { connection } from "next/server";
import client from "@/lib/mongodb";
import Products from "./components/Products.jsx";

async function ProductList() {
  await connection();

  const data = await client.db("shop").collection("products").find().toArray();

  const products = data.map((p) => ({
    ...p,
    _id: p._id.toString(),
    id: p.id ?? p._id.toString(),
  }));

  return <Products products={products} />;
}

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <ProductList />
      </Suspense>
    </main>
  );
}