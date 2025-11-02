import React from "react";
import { useForm } from "react-hook-form";
import { useState } from "react";
function FormDemo2(){

    let [user,setUsername]= useState([]); // for displaying the detailes in table after submit.

    const {register,handleSubmit , formState: {errors}} = useForm(); 
    // here the useForm hook returns an object, that containes 1.register--> for registering the lablels 
    // 2.handleSubmit--> to handle the submit action 
    // 3.formState--> to manage the form state like errors

    function handelSubmitdata(obj){  // this function is to handle the data on submit , to give as argument in handleSubmit of useForm
        console.log(obj)
        setUsername([...user,obj]); // updating the user state with new object containing form data with copy of previous data using spread operator note: it must enclose in array[]
    }

    function handelRemove(index){
        let copyarr=[...user]
        copyarr.splice(index,1);
        setUsername(copyarr);
    }

    return(
        <div>
            <h1 className="display-1 text-primary text-center">Form Demo 2</h1>
            <div className="container">
                <form className="w-50 mx-auto p-5 bg-light" onSubmit={handleSubmit(handelSubmitdata)}> 
                 {/* here we are calling handleSubmit function of useForm and passing our handelSubmitdata function as argument */}

                    <div>
                        <label htmlFor="username" className="form-label">Username</label>
                        <input type="username"  className="form-control" id="username" {...register("username" , {required: true, minLength:4 , maxLength: 10})}/>
                    </div>
                    {/* {above, ...registe  is used to register the input field with validation rules, it takes two arguments 1.field name 2.validation rules(object form)
                        Example: {...register("username" , {required: true, minLength:4 , maxLength: 10})
                        and the errors object is used to check for validation errors and display error messages accordingly   
                    } */}

                       { errors.username?.type === "required" && <p className="text-danger">* Username is required</p>}
                       {errors.username?.type === 'minLength' && <p className="text-danger">* Username must be of length 4 char</p>}

                    {/* { here we are checking for validation errors using the errors object, 
                        we have used optional chaining operator (?.) to avoid runtime errors if the username field has no errors
                        and useed conditional rendering to display error messages based on the type of validation error
                        we used && operator to render the error message only if the condition is true (no else part)

                    } */}
                    
                    <div>
                        <label htmlFor="password" className="form-label">password</label>
                        <input type="password" className="form-control" id="password" {...register("password" , {required: true})} />
                    </div>
                    {
                        errors.password?.type === "required" && <p className="text-danger">* password is required</p>
                    }
                    <button className="btn btn-success mt-3" type="submit">Submit</button>
                </form>
                
            </div>


            <div className="container">
                <h1 className="display-2 text-primary "> Login Details</h1>
                <table className="table table-bottom-bordered table-primary">
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th>Password</th>
                            <th>Delet</th>
                        </tr>
                    </thead>
                    <tbody>
                       {user.map((item, index) => <tr key={index}>
                        <td>{item.username}</td>
                        <td>{item.password}</td>
                        <td> <button className="btn btn-warning" onClick={()=>handelRemove(index)}>X</button></td>
                        </tr>)}
                       
                    </tbody>
                </table>
            
            </div>
        </div>
    )
}
export default FormDemo2;