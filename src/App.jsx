
import { useState } from "react";

import { tasks } from "./data/tasks";
import TaskSummary from "./components/TaskSummary";
import TaskFilters from "./components/TaskFilters";
import TaskList from "./components/TaskList";

function App() {
    const [selectedFilter, setSelectedFilter] = useState("All");

    const filteredTasks =
        selectedFilter === "All"
            ? tasks
            : tasks.filter((task) => task.status === selectedFilter);

    return (
        <main className="container">
            <>
                <header className="page-header">
                    <div>
                        <p className="eyebrow">WORKSPACE</p>
                        <h1>Task Management</h1>
                        <p className="page-description">
                            Organize your tasks and track your team's progress.
                        </p>
                    </div>

                    <div className="header-icon">✓</div>
                </header>

                <TaskSummary tasks={tasks} />

                <section className="tasks-section">
                    <div className="section-heading">
                        <div>
                            <h2>Tasks</h2>
                            <p>View and filter your assigned tasks.</p>
                        </div>

                        <span className="task-count">
                            {filteredTasks.length} Tasks
                        </span>
                    </div>

                    <TaskFilters
                        selectedFilter={selectedFilter}
                        onFilterChange={setSelectedFilter}
                    />

                    <TaskList tasks={filteredTasks} />
                </section>
            </>
        </main>
    );
}

export default App;
