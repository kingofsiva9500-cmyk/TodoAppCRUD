import { useState } from 'react'

const Header = ({addTodo}) => {

  const [TodoName, setTodoName] = useState("");
  const [Tododesc, setTododesc] = useState("");

  const handleSubmit = ()=>{
    addTodo(TodoName,Tododesc);
    setTodoName("");
    setTododesc("");
  }
  return (
    <div className='head-container'>
        <input placeholder="Todo Name" value={TodoName} type="text" className='input' onChange={(e)=>{setTodoName(e.target.value)}} />
        <input placeholder='Todo Description' value={Tododesc} type="text"  className='input'onChange={(e)=>{setTododesc(e.target.value)}}/>
        <button className='btn' onClick={handleSubmit}>Add Todo</button>
    </div>
  )
}

export default Header