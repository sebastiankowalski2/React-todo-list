import PropTypes from "prop-types";
import List from "./List";

export default function KanbanBoard({ cards, taskCallbacks }) {
  // Group cards by status (assuming cards have 'status' like 'todo','in-progress','done')
  const columns = [
    { id: "todo", title: "To Do" },
    { id: "in-progress", title: "In Progress" },
    { id: "done", title: "Done" }
  ];

  return (
    <div className="kanban-board">
      {columns.map(col => (
        <List
          key={col.id}
          id={col.id}
          title={col.title}
          cards={cards.filter(c => c.status === col.id)}
          taskCallbacks={taskCallbacks}
        />
      ))}
    </div>
  );
}

KanbanBoard.propTypes = {
  cards: PropTypes.arrayOf(PropTypes.object),
  taskCallbacks: PropTypes.object
};

KanbanBoard.defaultProps = {
  cards: []
};