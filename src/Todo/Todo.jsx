import React, { useState , useEffect } from "react";
import "./Todo.css";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./TodoDate";
import { getLocalTasks, saveLocalTasks } from "./TodoLocalStorage";


export const Todo = () => {
  const [tasks, setTasks] = useState(getLocalTasks)       
 

  // Add todo
  const handleFormSubmit = (inputValue) => {
    const { id, content, checked } = inputValue;

    if (!content.trim()) return;

    // check duplicate
    const ifTodoContentMatched = tasks.find(
      (task) => task.content === content
    );
    if (ifTodoContentMatched) {
      alert("Task already exists!");
      return;
    }

    setTasks((prevTasks) => [
      ...prevTasks,
      { id, content, checked },
    ]);
  };

  // delete task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // clear all
  const clearAllTasks = () => {
    setTasks([]);
  };


  // handle checked todo
    const handleCheckTodo = (index) => {
         setTasks((prevTasks) =>
           prevTasks.map((task, i) =>
             i === index ? { ...task, checked: !task.checked } : task
           )
         );
    };



  //localStorage
  useEffect(() => {
    if(Array.isArray(tasks)){
      localStorage.setItem("reactTodo", JSON.stringify(tasks));
 }
}, [tasks]); 



  return (
    <section className="todo-container">
      <header>
        <h1>Todo List</h1>
        <TodoDate />
      </header>

      <TodoForm onAddTodo={handleFormSubmit} />

      <section className="myUnorderedList">
        <ul>
          {tasks.map((curTask, index) => (
            <TodoList
              key={curTask.id}
              data={curTask}
              index={index}
              deleteTask={deleteTask}
              onHandleCheckedTodo={handleCheckTodo}
            />
          ))}
        </ul>
      </section>

      <section>
        <button className="clear-btn" onClick={clearAllTasks}>
          Clear all
        </button>
      </section>
    </section>
  );
};
