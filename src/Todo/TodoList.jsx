import React from "react";
import { MdCheck, MdDeleteForever } from "react-icons/md";

export const TodoList = ({ data, index, onHandleCheckedTodo, deleteTask }) => {
  return (
    <li className="listItem">
  <span className={data.checked ? "checkedList" : "notCheckedList"}>
    {data.content}
  </span>

  <button
    onClick={() => onHandleCheckedTodo(index)}
    className={`checkBtn ${data.checked ? "checked" : ""}`}
  >
    <MdCheck />
  </button>

  <button onClick={() => deleteTask(index)} className="deleteBtn">
    <MdDeleteForever />
  </button>
</li>

  );
};
