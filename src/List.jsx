import PropTypes from "prop-types";
import Card from "./Card";

export default function List({ id, title, cards, taskCallbacks }) {
  return (
    <div className="list">
      <h2 className="list_title">{title}</h2>
      {cards.map(card => (
        <Card key={card.id} {...card} taskCallbacks={taskCallbacks} />
      ))}
    </div>
  );
}

List.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  cards: PropTypes.arrayOf(PropTypes.object),
  taskCallbacks: PropTypes.object
};

List.defaultProps = {
  cards: []
};