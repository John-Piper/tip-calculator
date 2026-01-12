import React from "react";

const NumberInput = ({ children, value, onChange }) => {
  return (
    <div className="number-input">
      <span className="emoji" role="img" aria-label="money">
        💵
      </span>
      {children}
      <input type="number" value={value} onChange={onChange} />
    </div>
  );
};

export default NumberInput;
