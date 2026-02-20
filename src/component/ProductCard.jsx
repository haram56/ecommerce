import React from "react";

function ProductCard({ product }) {
  return (
    <div className="border rounded p-4 flex flex-col items-center shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-32 h-32 object-cover mb-2"/>
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-700 mb-2">${product.price}</p>
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;