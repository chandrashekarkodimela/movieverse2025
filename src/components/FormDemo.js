import React from "react";
import { useState } from "react";

function FormDemo(){

    let [username,setUsername]=useState("");
    let [password,setPassword]=useState("");

    function handleUsername(event){
        setUsername(event.target.value);
    }

    function handlePassword(event){
        setPassword(event.target.value);
    }

    function handleSubmit(event){
        event.preventDefault();
        console.log(username);
        console.log(password);
    }

    return(
        <div className="formDemo">
            <h1 className="display-1 text-primary text-center">Form Demo</h1>
            <div className="container">
                <form className="w-50 mx-auto" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username" className="form-label">Username</label>
                        <input type="text"  className="form-control" id="username" onChange={handleUsername}/>
                    </div>
                    <div>
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="passeord" className="form-control" id="password" onChange={handlePassword}/>
                    </div>
                    <button className="btn btn-warning mt-3" >Submit</button>
                </form>
                
            </div>
        </div>
    )


}

export default FormDemo