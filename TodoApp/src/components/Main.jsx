import TodoCard from './TodoCard'

const Main = ({todos , updateTodoStatus, updateTodo, DeleteTodo, setFilter,filter}) => {
  return (
    <div className='hollmain-container'>
        <div className='top-main'>
            <p>My Todos</p>
            <div>
            <label htmlFor="">Statua Filter:</label>
            <select value={filter} onChange={(e)=>(setFilter(e.target.value))}>
                 
                <option value="all">All</option>
                <option value="Completed">Completed</option>
                <option value="Not Cpmpleted">Not Completed</option>
            </select>
            </div>
            </div>
            {
              todos.length === 0 ?
              <h1 className='welcome'>Welcome todo app!</h1>
              :
            <div className='todo-container'>
             {
              todos.map((todo) => (
                <TodoCard key={todo.id} todo={todo} updateTodoStatus={updateTodoStatus} updateTodo={updateTodo} DeleteTodo={DeleteTodo}/>
              ))
             }
            </div>
}
        </div>

  )
}

export default Main