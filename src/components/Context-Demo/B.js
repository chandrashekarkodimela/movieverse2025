import React from "react";
import { CounterContext } from "../context/CounterContext";
import { useContext } from "react";
function B() {
    const [counter, setCounter]= useContext(CounterContext);
    return(
        <div className="component-a border p-3 bg-warning">
            <h2 className="text-primary">Component B</h2>
            <p>Counter Value: {counter}</p>
            <button className="btn btn-success me-2" onClick={ () => setCounter(counter + 1) }>Increment</button>
            <button className="btn btn-danger" onClick={ () => setCounter(counter - 1) }>Decrement</button>
        </div>
    )
}
export default B;