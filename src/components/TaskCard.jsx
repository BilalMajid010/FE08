
import { useState } from "react";

function TaskCard({ task }) {
    const [showDetails, setShowDetails] = useState(false);

    const statusClass = task.status.toLowerCase().replace(" ", "-");

    return (
        <article className="task-card">
            <div className="task-top">
                <span className={`task-status status-${statusClass}`}>
                    {task.status}
                </span>

                <span className={`priority priority-${task.priority.toLowerCase()}`}>
                    {task.priority === "High" && "🔴"}
                    {task.priority === "Medium" && "🟠"}
                    {task.priority === "Low" && "🟢"}
                    {" "}{task.priority} Priority
                </span>
            </div>

            <div className="task-content">
                <h3>{task.title}</h3>
                <p>{task.description}</p>
            </div>

            <div className="task-bottom">
                <span className="assigned-user">
                    Assigned to: <strong>{task.assignedTo || "Unassigned"}</strong>
                </span>

                <button
                    className="details-button"
                    onClick={() => setShowDetails(!showDetails)}
                >
                    {showDetails ? "Hide Details" : "Show Details"}
                </button>
            </div>

            {showDetails && (
                <div className="task-details">
                    <p>
                        <strong>Task ID:</strong> {task.id}
                    </p>

                    <p>
                        <strong>Status:</strong> {task.status}
                    </p>

                    {task.priority === "High" ? (
                        <p className="priority-message">
                            This task requires immediate attention.
                        </p>
                    ) : task.priority === "Medium" ? (
                        <p className="priority-message">
                            Complete this task according to the schedule.
                        </p>
                    ) : (
                        <p className="priority-message">
                            This task can be completed when time is available.
                        </p>
                    )}
                </div>
            )}
        </article>
    );
}

export default TaskCard;
