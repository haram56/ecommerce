import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { CartContext } from "../context/CartContext";
import Button from "../component/Button";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useContext(CartContext);

  if (!product) return <p>Product not found</p>;

  return (
    <div className="p-8 flex flex-col items-center bg-gray-100">
      <img src={product.image} alt={product.name} className="w-80 h-80 object-cover rounded mb-4"/>
      <h2 className="text-3xl font-bold">{product.name}</h2>
      <p className="text-xl text-gray-700 mb-2">${product.price}</p>
      <p className="mb-4">Category: {product.category}</p>
      <Button onClick={() => addToCart(product)}>Add to Cart</Button>
    </div>
  );
}

export default ProductDetails;