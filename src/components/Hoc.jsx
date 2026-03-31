import React from "react";

const Hoc = (Component) => {
  return function NewComponent(props) {
    const handleClick = () => {
      alert("Hello! Button clicked");
    };

    return <Component {...props} handleClick={handleClick} />;
  };
};

export default Hoc;