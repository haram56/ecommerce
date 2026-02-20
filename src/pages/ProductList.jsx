import React, { useState } from "react";
import ProductGrid from "../component/ProductGrid";
import SearchBar from "../component/SearchBar";
import CategoryFilter from "../component/CategoryFilter";
import { products } from "../data/products";

function ProductList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => 
    (selectedCategory === "All" || p.category === selectedCategory) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-100">
      <h2 className="text-4xl font-bold mb-6">All Products</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryFilter categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
      <ProductGrid products={filteredProducts}/>
    </div>
  );
}

export default ProductList;