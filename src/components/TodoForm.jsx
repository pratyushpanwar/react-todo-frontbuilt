import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";
function TodoForm() {

    const [todoTitle, setTodoTitle] = useState('')
    const [todoMsg, setTodoMsg] = useState('')
    const { createTodo } = useTodo()
    
    const add = (e) => {
        e.preventDefault()

        if(!todoTitle && !todoMsg) return;
        createTodo(todoTitle, todoMsg)
        setTodoTitle("")
        setTodoMsg("")

    }
  return (
    <form className="flex" onSubmit={add}>
      <input
        type="text"
        placeholder="Write Todo..."
        value={todoTitle}
        onChange={(e) => setTodoTitle(e.target.value)}
        className="mr-4 w-full border border-black/10 rounded-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
      />
      <input
        type="text"
        placeholder="Write TodoMsg.."
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
      />
      <button
        type="submit"
        className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
