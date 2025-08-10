import React from "react";

const Button = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
  >
    {children}
  </button>
);

export default Button;
