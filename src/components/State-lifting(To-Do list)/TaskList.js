import React from "react";
function TaskList(props){
    return(
        <div className="task-list">
            <h2 className="text-secondary mb-3">Tasks</h2>
            {props.tasks.length === 0 ? (
                <p className="text-muted">No tasks available. Please add a task.</p>
            ) : (
                <ul className="list-group">
                    {props.tasks.map((task, index) => (
                        <li key={index} className="list-group-item">
                            {task}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

}
export default TaskList;