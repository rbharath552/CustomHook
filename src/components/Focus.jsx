import { useRef } from "react";

const  Focus=()=> {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus(); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>useRef Input Focus</h2>

      <input 
        type="text" 
        ref={inputRef} 
        placeholder="Click button to focus"
      />

      <br /><br />

      <button className="bg-amber-300 text-gray-800  p-1 rounded" onClick={handleFocus}>Focus Input</button>
    </div>
  );
}

export default Focus;