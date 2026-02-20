import React from "react";
import HeroSection from "../component/HeroSection";
import ProductGrid from "../component/ProductGrid";
import { products } from "../data/products";

function Home() {
  return (
    <div className="bg-gray-100">
      <HeroSection />
      <div className="p-8">
        <h2 className="text-4xl font-bold mb-6">Featured Products</h2>
        <ProductGrid products={products.slice(0, 6)} />
      </div>
    </div>
  );
}

export default Home;