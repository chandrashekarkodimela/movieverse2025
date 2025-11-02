import React from "react";
import { CounterContext } from "./CounterContext";
import { useState } from "react";
import { useEffect } from "react";

function Store({ children }) {
    let [counter, setCounter] = useState(20);
    let [users,setUsers]= useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((responce)=> responce.json())
        .then((data)=>{
            setUsers(data);
        })
    })
    return(
        <CounterContext.Provider value={ [counter, setCounter, users] }>
            {children}
        </CounterContext.Provider>
    )

}
export default Store;