import { useState } from "react";
import PropTypes from "prop-types";
import CheckList from "./CheckList";

export default function Card(props) {
  const [showDetails, setShowDetails] = useState(false);
  const sideColor = {
    position: "absolute",
    zIndex: -1,
    top: 0,
    bottom: 0,
    left: 0,
    width: 7,
    backgroundColor: props.color || "gray"
  };

  return (
    <div className="card">
      <div style={sideColor} />
      <div
        className={showDetails ? "card_title card_title--is-open" : "card_title"}
        onClick={() => setShowDetails(!showDetails)}
        role="button"
        tabIndex={0}
      >
        {props.title}
      </div>
      {showDetails && (
        <div className="card_details">
          <p>{props.description}</p>
          <CheckList
            cardID={props.id}
            tasks={props.tasks || []}
            taskCallbacks={props.taskCallbacks}
          />
        </div>
      )}
    </div>
  );
}

const titlePropType = (props, propName, componentName) => {
  if (props[propName]) {
    const value = props[propName];
    if (typeof value !== "string") {
      return new Error(`Invalid ${propName} in ${componentName}: expected a string.`);
    }
    if (value.length > 80) {
      return new Error(`${propName} in ${componentName} is longer than 80 characters`);
    }
  }
  return null;
};

Card.propTypes = {
  id: PropTypes.number,
  title: titlePropType,
  description: PropTypes.string,
  color: PropTypes.string,
  status: PropTypes.string,
  tasks: PropTypes.arrayOf(PropTypes.object),
  taskCallbacks: PropTypes.object
};

Card.defaultProps = {
  tasks: []
};