import { useContext, createContext } from "react";


export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            title: "Sample Todo",
            description: "This is a sample todo item",
            isCompleted: false,
        },
    ],

    getAllTodos: () => {},
    createTodo: (title, description) => {},
    toggleTodoStatus: (id) => {},
    editTodo: (id, todoData) => {},
    deleteTodo: (id) => {},
});

export const useTodo = () => useContext(TodoContext);

export const TodoProvider = TodoContext.Provider;