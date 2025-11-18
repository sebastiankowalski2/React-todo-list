import PropTypes from "prop-types";

export default function CheckList(props) {
  const tasks = (props.tasks || []).map((task) => {
    return (
      <li key={task.id} className="checklist_task">
        <input
          type="checkbox"
          defaultChecked={task.done}
          onChange={() => props.taskCallbacks.toggle(props.cardID, task.id)}
        />
        {task.name}{" "}
        <a
          href="#"
          className="checklist_task--remove"
          onClick={(e) => { e.preventDefault(); props.taskCallbacks.delete(props.cardID, task.id); }}
        >
          x
        </a>
      </li>
    );
  });

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && e.target.value.trim() !== "") {
      props.taskCallbacks.add(props.cardID, e.target.value.trim());
      e.target.value = "";
    }
  };

  return (
    <div className="checklist">
      <ul>{tasks}</ul>
      <input
        type="text"
        className="checklist--add-task"
        placeholder="Enter new task..."
        onKeyUp={handleKeyPress}
      />
    </div>
  );
}

CheckList.propTypes = {
  cardID: PropTypes.number,
  tasks: PropTypes.arrayOf(PropTypes.object),
  taskCallbacks: PropTypes.object
};

CheckList.defaultProps = {
  tasks: []
};