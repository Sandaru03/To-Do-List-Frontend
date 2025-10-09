import React from "react";
import "./TodoCard.css"; 
import { FaEdit, FaTrash } from "react-icons/fa";

const TodoCard = ({ todo, onEdit, onDelete, onToggleStatus }) => {
  return (
    <div className="todo-card">
      <div className="todo-card-header">
        <span className="todo-title">{todo.title}</span>
        <button
          className={`todo-status ${todo.isCompleted ? "complete" : "incomplete"}`}
          onClick={() => onToggleStatus(todo)}
        >
          {todo.isCompleted ? "Complete" : "Incomplete"}
        </button>
      </div>

      <div className="todo-card-body">
        <p className="todo-desc">{todo.description}</p>
        <p className="todo-date">
          Date : {new Date(todo.createdAt).toISOString().split("T")[0]}
        </p>
      </div>

      <div className="todo-card-actions">
        <button className="btn edit-btn" onClick={() => onEdit && onEdit(todo)}>
          <FaEdit />
        </button>
        <button className="btn delete-btn" onClick={() => onDelete(todo._id)}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default TodoCard;
