
function TaskSummary({ tasks }) {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status !== "Completed"
    ).length;

    return (
        <div className="summary-grid">
            <article className="summary-card">
                <span>Total Tasks</span>
                <strong>{totalTasks}</strong>
            </article>

            <article className="summary-card">
                <span>Completed</span>
                <strong>{completedTasks}</strong>
            </article>

            <article className="summary-card">
                <span>Pending</span>
                <strong>{pendingTasks}</strong>
            </article>
        </div>
    );
}

export default TaskSummary;
