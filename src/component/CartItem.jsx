import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  return (
    <div className="flex justify-between items-center bg-white p-4 mb-4 rounded shadow">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p>${item.price}</p>
      </div>
      <input 
        type="number" 
        min="1" 
        value={item.quantity} 
        onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
        className="w-16 p-1 border rounded"
      />
      <button onClick={() => removeFromCart(item.id)} className="bg-red-500 text-white px-4 py-1 rounded">Remove</button>
    </div>
  );
}

export default CartItem;