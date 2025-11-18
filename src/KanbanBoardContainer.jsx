import { useState, useEffect } from "react";
import KanbanBoard from "./KanbanBoard";

import PropTypes from "prop-types";
import { produce } from "immer";

export default function KanbanBoardContainer() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    let mounted = true;
    async function loadCards() {
      try {
        const res = await fetch("./cards.json");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        if (mounted) setCards(data);
      } catch (err) {
        console.error("Error fetching cards:", err);
        // fallback to empty array
        if (mounted) setCards([]);
      }
    }
    loadCards();
    return () => { mounted = false; };
  }, []);

  function addTask(cardId, taskName) {
    setCards(prev =>
      produce(prev, draft => {
        const card = draft.find(c => c.id === cardId);
        if (!card) return;
        card.tasks.push({
          id: Date.now(),
          name: taskName,
          done: false
        });
      })
    );
  }

  function deleteTask(cardId, taskId) {
    setCards(prev =>
      prev.map(card =>
        card.id === cardId
          ? { ...card, tasks: card.tasks.filter(t => t.id !== taskId) }
          : card
      )
    );
  }

  function toggleTask(cardId, taskId) {
    // using structured update via produce for immutability
    setCards(prev =>
      produce(prev, draft => {
        const card = draft.find(c => c.id === cardId);
        if (!card) return;
        const task = card.tasks.find(t => t.id === taskId);
        if (!task) return;
        task.done = !task.done;
      })
    );
  }

  const taskCallbacks = { add: addTask, delete: deleteTask, toggle: toggleTask };

  return <KanbanBoard cards={cards} taskCallbacks={taskCallbacks} />;
}

KanbanBoardContainer.propTypes = {};