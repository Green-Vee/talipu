"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image_url?: string;
}

interface ProductGridProps {
  onSelectProduct: (product: Product) => void;
}

export default function ProductGrid({ onSelectProduct }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from Supabase on component mount
  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from("products").select("*");

      if (error) {
        console.error("Error fetching products from Supabase:", error);
      } else if (data) {
        setProducts(data);
      }

      setLoading(false);
    }

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-[#BE3979]/70 text-sm animate-pulse">
        Curating collection...
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20 text-[#BE3979]/70 text-sm">
        No signature items available at the moment. Check back soon.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          onClick={() => onSelectProduct(product)}
          className="group bg-white border border-[#E879A8]/30 rounded-3xl overflow-hidden shadow-lg shadow-[#EC4899]/5 hover:border-[#EC4899] hover:shadow-xl hover:shadow-[#EC4899]/10 transition-all duration-300 cursor-pointer flex flex-col"
        >
          {/* Product Image Frame */}
          <div className="relative h-64 overflow-hidden bg-[#FCE0EB]">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#BE3979]/50 font-serif">
                Talipu Bakery
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#BE3979]/20 via-transparent to-transparent opacity-80"></div>
          </div>

          {/* Card Details & Action */}
          <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#333333] group-hover:text-[#BE3979] transition">
                {product.name}
              </h3>

              <p className="text-xs text-[#BE3979] mt-1 font-semibold">
                MK {product.price?.toLocaleString()}
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectProduct(product);
              }}
              className="w-full bg-[#FCE0EB] border border-[#E879A8]/40 text-[#BE3979] font-bold text-xs py-2.5 rounded-xl group-hover:bg-[#EC4899] group-hover:text-white group-hover:border-[#EC4899] transition-all duration-300 uppercase tracking-wider cursor-pointer"
            >
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}