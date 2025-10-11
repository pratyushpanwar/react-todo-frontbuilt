import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL,
    timeout: 120000,
})

export const createTodoApi = (title, description) => {
    return api.post(
        '/todos',
        {title, description},
        {headers: {'Content-Type': 'application/json'}}
    )
}

export const getAllTodosApi = () => {
    return api.get(
        '/todos',
        {params: {query: null, complete: null}},
        {headers: {accept: 'application/json'}}
    )
}

export const toggleTodoStatusApi = (id) => {
    return api.patch(
        `/todos/toggle/status/${id}`,
        {},
        {headers: {accept: 'application/json'}}
    
    )
}

export const editTodoApi = (id, {title, description}) => {
    return api.patch(
        `/todos/${id}`,
        {title:title, description:description},
        {headers: {accept: 'application/json', 'content-type': 'application/json'}},
        
    )
}

export const deleteTodoApi = (id) => {
    return api.delete(
        `/todos/${id}`
    
    )
}