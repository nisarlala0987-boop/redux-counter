import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./Component/counterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h1>Redux Counter</h1>

      <div className="count">{count}</div>

      <div className="buttons">
        <button className="inc" onClick={() => dispatch(increment())}>
          +
        </button>

        <button className="dec" onClick={() => dispatch(decrement())}>
          -
        </button>

        <button className="reset" onClick={() => dispatch(reset())}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;