import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { CartProvider } from "./context/CartContext";   // 👈 add this

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>      {/* 👈 wrap here */}
      <App />
    </CartProvider>
  </React.StrictMode>
);