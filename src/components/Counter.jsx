import { useState } from "react";

const Counter=()=> {
  
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      
      <h2>{count}</h2>

      <button className="bg-amber-300 text-gray-800  p-1 rounded" onClick={() => setCount(count + 1)}>Increment</button>
      <button className="bg-amber-300 text-gray-800  p-1 rounded" onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        Decrement
      </button>
      <button  className="bg-amber-300 text-gray-800  p-1 rounded" onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default Counter;