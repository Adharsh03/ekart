"use client";

import { useEffect, useRef, useState } from "react";
import { ProductProps } from "@/types/ProductProps";
import { getAllProducts } from "@/lib/api";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

export default function SearchComponent() {
  const [allProducts, setAllProducts] = useState<ProductProps[]>([]);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState<ProductProps[]>([]);
  const [open, setOpen] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getAllProducts().then(setAllProducts);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setFiltered([]);
      setOpen(false);
      return;
    }

    const results = allProducts.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );

    setFiltered(results);
    setOpen(true);
  }, [query, allProducts]);

  useEffect(() => {
    const handler = (e: any) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-xl mx-auto">
      {/* SEARCH INPUT */}
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-black focus:border-black transition"
      />

      {/* DROP DOWN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-14 bg-white border rounded-lg shadow-xl max-h-80 overflow-y-auto z-[999]"
          >
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.id}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition"
                >
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                  <div className="flex flex-col">
                    <span className="font-medium">{item.title}</span>
                    <span className="text-sm text-gray-500 truncate max-w-[200px]">
                      {item.description}
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="px-4 py-4 text-gray-500 text-center">
                No products found
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
