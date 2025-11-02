import React from "react";

export function Button({ children, className, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-lg font-semibold transition-transform transform hover:scale-105 ${className}`}
    >
      {children}
    </button>
  );
}
