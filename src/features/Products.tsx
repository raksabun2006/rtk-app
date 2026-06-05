"use client";

import Image from "next/image";
import { useGetAllProductQuery } from "@/service/ecomerce";
import { ProductType } from "@/lib/products";

export default function ProductList() {
  const { data, error, isLoading } = useGetAllProductQuery();

  if (isLoading) return <div>Loading products…</div>;
  if (error) return <div>Failed to load products.</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {data?.map((p: ProductType) => (
        <div key={p.uuid} className="border rounded-md p-3 shadow-sm bg-white">
          {p.thumbnail && (
            <div className="w-full h-40 relative mb-2">
              <Image
                src={p.thumbnail}
                alt={p.name}
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          )}
          <h3 className="text-lg font-medium">{p.name}</h3>
          {/* <p className="text-sm text-muted-foreground">{p.category}</p> */}
          <p className="mt-2 text-sm line-clamp-2 text-gray-700">
            {p.description}
          </p>
          <div className="mt-3 font-semibold">${p.priceOut.toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
}
