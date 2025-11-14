

import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductsByCategory, products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { SlidersHorizontal, X } from "lucide-react";

const Category: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const categoryProducts = category ? getProductsByCategory(category) : products;
  const brands = Array.from(new Set(products.map((p) => p.brand)));

  const filteredProducts = categoryProducts.filter((product) => {
    const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
    const ratingMatch = product.rating >= minRating;
    return brandMatch && ratingMatch;
  });

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-6">
        {/* Header Row with Filters */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h1 className="text-2xl font-bold capitalize">{category || "All Products"}</h1>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 rounded-full px-4 py-2 border-gray-300 hover:bg-gray-100"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Flipkart-style layout */}
        <div className="flex gap-6">
          {/* Sidebar (visible only when filters open) */}
          {showFilters && (
            <aside className="w-64 bg-white border rounded-lg shadow-sm p-4 h-fit sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button onClick={() => setShowFilters(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Brand</h3>
                <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-2">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 text-sm cursor-pointer">
                      <Checkbox
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={() => toggleBrand(brand)}
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Customer Rating</h3>
                {[4, 3, 2, 1].map((rating) => (
                  <label key={rating} className="flex items-center gap-2 text-sm cursor-pointer">
                    <Checkbox
                      checked={minRating === rating}
                      onCheckedChange={() => setMinRating(rating)}
                    />
                    <span>{rating}+ Stars</span>
                  </label>
                ))}
              </div>

              <Button
                variant="outline"
                className="w-full text-sm"
                onClick={() => {
                  setSelectedBrands([]);
                  setMinRating(0);
                }}
              >
                Clear Filters
              </Button>
            </aside>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            <p className="text-gray-600 mb-4">{filteredProducts.length} products found</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Category;