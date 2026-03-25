import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment,incrementByAmount } from "./redux/features/counterSlice";
// useDispatch : we dispatch our actions
// deport the action and play the other rest actions
const App = () => {
  // Two-way binding
  const [num,setNum] = useState(10);

  // make the changes after clicking the button
  const dispatch = useDispatch();
  // showcase the current value of the count
  const count = useSelector((state) => state.counter.value);

  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        Decrement
      </button>
      <input type="number" value = {num} onChange={(event)=>{
        setNum(event.target.value)
      }}/>
      <button onClick={()=>{
        dispatch(incrementByAmount(Number(num)))
      }}>
        Inc By Amount
      </button>
    </div>
  );
};

export default App;
