import React from "react";

function CartSummary({ total }) {
  return (
    <div className="bg-white p-4 rounded shadow mt-4">
      <h3 className="text-xl font-bold">Total: ${total}</h3>
      <button className="mt-2 w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">
        Checkout
      </button>
    </div>
  );
}

export default CartSummary;