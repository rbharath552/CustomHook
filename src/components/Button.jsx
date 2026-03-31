import React from "react";

const Button=({ handleClick })=> {
  return (
    <button  className="bg-amber-300 text-gray-800  p-1 rounded" onClick={handleClick}>
      Click Me
    </button>
  );
}

export default Button;