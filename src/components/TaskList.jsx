
import TaskCard from "./TaskCard";

function TaskList({ tasks }) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No tasks found</h3>
                <p>Try selecting another filter.</p>
            </div>
        );
    }

    return (
        <>
            <div className="task-list">
                {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </>
    );
}

export default TaskList;
