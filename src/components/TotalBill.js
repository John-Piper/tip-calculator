import React from "react";

const TotalBill = ({ bill, myTip, friendTip }) => {
  function parseTip(tip) {
    // If tip is a falsy value, return 0
    if (!tip) return 0;
    // Try to parse as float
    const parsed = parseFloat(tip);
    return isNaN(parsed) ? 0 : parsed;
  }

  const myTipAmount = (parseFloat(bill) * parseFloat(parseTip(myTip))).toFixed(
    2
  );
  const friendTipAmount = (
    parseFloat(bill) * parseFloat(parseTip(friendTip))
  ).toFixed(2);
  const totalTipAmount = (
    parseFloat(myTipAmount) + parseFloat(friendTipAmount)
  ).toFixed(2);
  const totalAmount = (parseFloat(bill) + parseFloat(totalTipAmount)).toFixed(
    2
  );

  const totalAmountString = isNaN(totalAmount)
    ? "0.00"
    : `You pay $${totalAmount} (Bill: $${bill} + Your Tip: $${myTipAmount} + Friend's Tip: $${friendTipAmount})`;

  return (
    <div className="total-bill">
      <span className="emoji" role="img" aria-label="total">
        🧾
      </span>
      <h2>{totalAmountString}</h2>
    </div>
  );
};

export default TotalBill;
