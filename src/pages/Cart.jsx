import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../component/CartItem";
import CartSummary from "../component/CartSummary";

function Cart() {
  const { cart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-8 bg-gray-100">
      <h2 className="text-4xl font-bold mb-6">Your Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty</p> : (
        <div>
          {cart.map(item => <CartItem key={item.id} item={item}/>)}
          <CartSummary total={total}/>
        </div>
      )}
    </div>
  );
}

export default Cart;