import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount } from "./CounterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState("");

  const handleIncrement = () => {
    const value = parseInt(amount, 10);
    if (!isNaN(value)) {
      dispatch(incrementByAmount(value));
      setAmount("");
    }
  };

  return (
    <div>
      <h3> Count : {count} </h3>
      <div>
        <button onClick={() => dispatch(increment())}> Increment </button>
        <button onClick={() => dispatch(decrement())}> Decrement</button>
      </div>

      <div>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter Amount"
        />
        <button onClick={handleIncrement}> Increment By Amount </button>
      </div>
    </div>
  );
}

export default Counter;
