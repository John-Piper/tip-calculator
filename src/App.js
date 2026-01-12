import "./App.css";
import "./components/components.css";
import { useState } from "react";
import NumberInput from "./components/NumberInput";
import PercentInput from "./components/PercentInput";
import TotalBill from "./components/TotalBill";
import ResetButton from "./components/ResetButton";

function App() {
  const [billAmount, setBillAmount] = useState(0);
  const [myTipPercent, setMyTipPercent] = useState("0");
  const [friendTipPercent, setFriendTipPercent] = useState("0");

  function resetValues() {
    setBillAmount(0);
    setMyTipPercent("0");
    setFriendTipPercent("0");
  }

  return (
    <div className="App">
      <h1>🧾 Tip Calculator</h1>
      <NumberInput
        value={billAmount}
        onChange={(e) => setBillAmount(e.target.value)}
      >
        <span>How much was the bill?</span>
      </NumberInput>
      <PercentInput
        value={myTipPercent}
        onChange={(e) => setMyTipPercent(e.target.value)}
      >
        <span>What percentage tip would you like to leave?</span>
      </PercentInput>
      <PercentInput
        value={friendTipPercent}
        onChange={(e) => setFriendTipPercent(e.target.value)}
      >
        <span>What percentage tip would your friend like to leave?</span>
      </PercentInput>
      <TotalBill
        bill={billAmount}
        myTip={myTipPercent}
        friendTip={friendTipPercent}
      />
      <ResetButton resetValues={resetValues} />
    </div>
  );
}

export default App;
