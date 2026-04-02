import { auth } from "@/auth";
import ProductCardComponent from "@/components/ProductCardComponent";
import { getAllProductService } from "@/service/product.service";
import React from "react";

export default async function page() {
  const session = await auth();
  const products = await getAllProductService();
  console.log("this is session in products page :", session);
  console.log("this is products in products page :", products);

  const list = Array.isArray(products)
    ? products
    : products?.payload ?? products?.data ?? [];

  if (!list || list.length === 0) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <p className="text-gray-500">No products found yet.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Customer Directory</h1>
        <div className="grid grid-cols-3 gap-10 mb-10 max-h-[80vh] overflow-y-auto pr-2">
            {list.map((product) => (
              <ProductCardComponent key={product.id || product._id || product.name} product={product} />
            ))}
        </div>
      </div>
    </div>
  );
}