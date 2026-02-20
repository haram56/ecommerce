import React from "react";

function Button({ children, onClick, className }) {
  return (
    <button 
      onClick={onClick} 
      className={`bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;