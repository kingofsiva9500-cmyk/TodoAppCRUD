import Header from './components/Header'
import Main from './components/Main'
import './App.css'
import { useState } from 'react'
const App = () => {
  const [todos , setTodos] = useState([]);
  const [filter , setFilter] = useState("all");

  const addTodo = (name , desc)=>{
    setTodos([...todos,{id:Date.now(),TodoName: name , Tododesc:desc , status:"Not Completed"}])
  }
  const updateTodoStatus = (todoStatus,todoId)=>{
    setTodos(todos.map((todo)=>(todo.id === todoId ? {...todo ,status:todoStatus} : todo)))
  }
  const updateTodo = (todoId, name, desc)=>{
    setTodos(todos.map((todo)=>
      todo.id === todoId ? {...todo, TodoName:name, Tododesc:desc} : todo
    ))
  }
  const FilterTodo = todos.filter((todo)=>{
       if (filter === "all") return true;
       return todo.status == filter;
  })
const DeleteTodo = (todoId) => {
  setTodos(todos.filter((todo) =>( todo.id !== todoId))
  )
}
  return (
    <div>
      <h1 className='title'>My Todo</h1>
      <Header addTodo={addTodo} />
      <Main  
      todos={FilterTodo} 
      updateTodoStatus={updateTodoStatus}
      updateTodo={updateTodo}
       DeleteTodo={DeleteTodo}
      setFilter={setFilter}
      filter={filter}/>
    </div>
  )
}

export default App