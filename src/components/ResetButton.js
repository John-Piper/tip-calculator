import React from "react";

const ResetButton = ({ resetValues }) => {
  return (
    <button type="button" className="reset-btn" onClick={resetValues}>
      <span className="emoji" role="img" aria-label="reset">
        🔴
      </span>
      Reset
    </button>
  );
};

export default ResetButton;
