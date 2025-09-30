import React, { useState } from "react";

export const TodoForm = ({ onAddTodo }) => {
  const [inputValue, setInputValue] = useState({
    id: "",
    content: "",
    checked: false,
  });

  const handleInputChange = (value) => {
    setInputValue({
      id: Date.now(), // unique id
      content: value,
      checked: false,
    });
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!inputValue.content.trim()) return; // empty task avoid
    onAddTodo(inputValue);
    setInputValue({ id: "", content: "", checked: false }); // reset
  };

  return (
    <section className="form">
      <form onSubmit={handleFormSubmit}>
        <div>
          <input
            className="todo-input"
            type="text"
            placeholder="Enter your task"
            autoComplete="off"
            value={inputValue.content}  
            onChange={(event) => handleInputChange(event.target.value)}
          />
        </div>
        <div>
          <button className="todo-btn" type="submit">
            Add Task
          </button>
        </div>
      </form>
    </section>
  );
};
