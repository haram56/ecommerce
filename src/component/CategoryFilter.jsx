import React from "react";

function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex gap-4 mb-4">
      {categories.map(cat => (
        <button 
          key={cat} 
          className={`px-4 py-1 rounded ${selectedCategory === cat ? "bg-purple-600 text-white" : "bg-gray-200"}`}
          onClick={() => setSelectedCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;