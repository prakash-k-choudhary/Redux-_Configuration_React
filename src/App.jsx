import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementbyamount,
  incrementbyfive,
} from "../redux/features/counterSlice";

const App = () => {
  const [num, setNum] = useState(5);

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <br />
      <br />
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <br />
      <br />
      <button onClick={() => dispatch(incrementbyfive())}>
        Increment By 5
      </button>
      <br />
      <br />
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
      />
      <button onClick={() => dispatch(incrementbyamount(Number(num)))}>
        Incremnt By Amount
      </button>
    </div>
  );
};

export default App;
