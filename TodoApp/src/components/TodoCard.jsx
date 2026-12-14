import { useState } from "react"


const TodoCard = ({todo,updateTodoStatus,updateTodo,DeleteTodo}) => {
  const [isEdit , setIsEdit] = useState(false);
  const [editName, setEditName] = useState(todo.TodoName);
  const [editDesc, setEditDesc] = useState(todo.Tododesc);
  
  const handleUpdate = ()=>{
      updateTodo(todo.id, editName, editDesc)
      setIsEdit(false)
  }
  return (
    <div className='todo-card'>
       {
        isEdit ? (
          <>
              <h3>Name:</h3>
              <input type="text" value={editName} className="in" onChange={(e)=>setEditName(e.target.value)} />
               <p>Description:</p>
               <input type="text" value={editDesc} className="in" onChange={(e)=>setEditDesc(e.target.value)} />
               </>
        ) :(
          <>
           <h3>Name:{todo.TodoName}</h3>
        <p>Description:{todo.Tododesc}</p>
        </>
        )
       }
       <div className="update-container">
            <label htmlFor="">Statua Filter:</label>
            <select name="" id="" value={todo.status}
             className="update-select"
            onChange={(e)=>updateTodoStatus(e.target.value, todo.id)}>
               <option value="All">All</option>
                <option value="Completed">Completed</option>
                <option value="Not Completed">Not Completed</option>
            </select>
            {
              isEdit && <button onClick={handleUpdate} className="update">Update</button>
            }
            </div>
            <div className='btn-container'>
              <button className='btn-green' onClick={()=>setIsEdit(true)}>Edit</button>
              <button className='btn-red' onClick={()=>DeleteTodo(todo.id)}>Delete</button>
            </div>
    </div>
  )
}

export default TodoCard