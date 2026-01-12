import React from "react";

const PercentInput = ({ children, value, onChange }) => {
  // Define labeled options for percent choices
  const options = [
    { label: "No tip (0%)", value: "0", emoji: "😐" },
    { label: "It was good (10%)", value: "0.1", emoji: "🙂" },
    { label: "It was okay (15%)", value: "0.15", emoji: "👍" },
    { label: "Absolutely amazing! (20%)", value: "0.2", emoji: "🤩" },
  ];
  return (
    <div className="percent-input">
      <span className="emoji" role="img" aria-label="percent">
        💯
      </span>
      {children}
      <select value={value} onChange={onChange}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.emoji} {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PercentInput;
