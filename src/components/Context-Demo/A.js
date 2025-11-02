import React from "react";
import { CounterContext } from "../context/CounterContext";
import { useContext } from "react";
import B from "./B";
function A() {
    const [counter, setCounter,users]= useContext(CounterContext);
    return(
        <div className="component-a border p-3 bg-secondary">
            <h2 className="text-primary">Component A</h2>
            <p>Counter Value: {counter}</p>
            {/* <div>
                {users.map((user,index)=> <p key={index}>{user.name}</p>) }
            </div> */}

            { /* also used for Ajax calls */}
            <button className="btn btn-success me-2" onClick={ () => setCounter(counter + 1) }>Increment</button>
            <button className="btn btn-danger" onClick={ () => setCounter(counter - 1) }>Decrement</button>

            <B />
        </div>
    )
}
export default A;