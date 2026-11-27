
const filters = ["All", "Pending", "In Progress", "Completed"];

function TaskFilters({ selectedFilter, onFilterChange }) {
    return (
        <div className="filters">
            {filters.map((filter) => (
                <button
                    key={filter}
                    className={`filter-button ${
                        selectedFilter === filter ? "active" : ""
                    }`}
                    onClick={() => onFilterChange(filter)}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}

export default TaskFilters;
