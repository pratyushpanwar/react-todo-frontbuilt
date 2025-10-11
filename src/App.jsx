import React, { useState, useEffect } from 'react'
import { TodoProvider } from './context/TodoContext'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import { createTodoApi, deleteTodoApi, editTodoApi, getAllTodosApi, toggleTodoStatusApi } from './api/api'


function App() {

  const [todos, setTodos] = useState([])

  const createTodo = async (title, description) => {
    try {
      let response = await createTodoApi(title, description)
      response = response.data
      if(response.statusCode === 201) {
        response = response.data
        // console.log(response)
        setTodos((prev) => [{
          id: response._id, 
          title: response.title, 
          description: response.description, 
          isCompleted: response.isCompleted
        }, ...prev])
      } else {
        console.log("i got this status code :: ", response.statusCode)
      }
    } catch (error) {
      console.log('createTodo :: App :: error ', error)
    }
  }

  const editTodo = async(id, todoData) => {
    try {
      let response = await editTodoApi(id, todoData)
      if(response.status === 200) {
        response = response.data.data
        // console.log(response)
        setTodos((prev) => prev.map((todo) => todo.id === id ? 
          {...todo, title: response.title, description: response.description} 
          : todo
        ))
      } else {
        console.log("i got this else code :: editTodo :: App.jsx")
      }
    } catch (error) {
      console.log('editTodo :: App :: error ', error)
    }
  }

  const deleteTodo = async(id) => {
    try {
      let response = await deleteTodoApi(id)
      if(response.status === 200) {
        response = response.data
        setTodos((prev) => prev.filter((todo) => todo.id !== id))
      } else {
        console.log("i got this status code :: ")
      }
    } catch (error) {
      console.log('deleteTodo :: App :: error ', error)
    }
  }

  const toggleTodoStatus = async(id) => {
    try {
      const response = await toggleTodoStatusApi(id);
      
      if(response.status === 200) {
        const todoData = response.data.data;
        const newIsCompleted = todoData.isComplete;
        
        setTodos((prev) => prev.map((todo) => 
          todo.id === id ? {...todo, isCompleted: newIsCompleted} : todo 
        ));
      } else {
        console.log("Toggle failed with status:", response.status);
      }
    } catch (error) {
      console.error('toggleTodoStatus error:', error);
    }
  }

  const getAllTodos = async() => {
    try {
      let response = await getAllTodosApi()
      response = response.data
      if(response.statusCode === 200) {
        response = response.data
        console.log(response)
        const array = response.map((todo) => ({
          id: todo._id, 
          title: todo.title, 
          description: todo.description, 
          isCompleted: todo.isComplete
        }))
        setTodos(array)
      } else {
        console.log("i got this status code :: ", response.statusCode)
      }
    } catch (error) {
      console.log('getAllTodo :: App :: error ', error)
    }
  }

  useEffect(() => {
    ;(async() => {
      try {
        const todos = await getAllTodos()
        if(todos?.length > 0) {
          setTodos(todos)
        }
      } catch (error) {
        console.log(error)
      }
    })()
  }, [])

  return (
    <TodoProvider value={{todos, createTodo, toggleTodoStatus, editTodo, deleteTodo, getAllTodos}}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              <div key={todo.id} className='w-full'>
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
