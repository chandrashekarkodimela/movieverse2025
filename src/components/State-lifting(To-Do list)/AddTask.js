import React from "react";
import { useForm } from "react-hook-form";

function AddTask(props) {
    let {
        register,
        handleSubmit,
    } = useForm();
    
    function onSubmit(data) {
        props.setTask([...props.tasks, data.newtask]);
    }
    
    return (
        <div className="add-task mb-4">
        <form onSubmit={handleSubmit(onSubmit)} className="d-flex">
            <input
            type="text"
            id="newtask"
            className="form-control me-2"
            placeholder="Enter a new task"
            {...register("newtask", { required: true })}
            />
            <button type="submit" className="btn btn-primary">
            Add Task
            </button>
        </form>
        </div>
    );
}
export default AddTask;