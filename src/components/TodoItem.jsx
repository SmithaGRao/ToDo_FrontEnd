import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-content" onClick={() => onToggle(todo._id, !todo.completed)}>
                <span className="checkbox">{todo.completed ? '✔' : ''}</span>
                <span className="text">{todo.text}</span>
            </div>
            <button className="delete-btn" onClick={() => onDelete(todo._id)}>
                ✕
            </button>
        </div>
    );
};

export default TodoItem;
