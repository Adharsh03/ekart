"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProductProps } from "@/types/ProductProps";
import { getAllProducts } from "@/lib/api";
import ProductGallery from "@/components/ProductGallery";
import { useCart } from "@/context/CartContext";
import Footer from "@/components/Footer";

export default function ProductPage() {
  const { addToCart } = useCart();
  const params = useParams();
  const id = Number(params.id);

  const [products, setProducts] = useState<ProductProps[]>([]);

  // Load products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        console.log("Error:", err);
      }
    };
    fetchProducts();
  }, []);

  const product = products.find((p) => p.id === id);

  if (!product) return <div className="text-center mt-20 text-xl">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col">

      <main className="mt-[100px] flex-1 px-10 md:px-32 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">


          <div>
            <ProductGallery images={product.images} />
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold">{product.title}</h1>

            <p className="text-gray-500 text-sm">(Rating: {product.rating})</p>

            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            <h2 className="text-2xl font-bold mt-2">${product.price}</h2>

   
            <div className="flex gap-4 mt-4">
              <button
                onClick={() => addToCart(product)}
                className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-md font-semibold"
              >
                Add to Cart
              </button>

              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-semibold">
                Buy Now
              </button>
            </div>

   
            {product.specifications && (
              <div className="mt-8">
                <h3 className="text-xl font-bold mb-2">Specifications</h3>
                <ul className="list-disc ml-5 text-gray-700">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <li key={key}>
                      <strong>{key}: </strong>
                      {value}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
