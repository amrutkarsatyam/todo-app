import TodoForm from './Form.jsx'
import TodoList from './List.jsx'
import './App.css';
import React from 'react'

function App() {
  const [todos,setTodos]=React.useState([]);

  const add=(val)=>{
    setTodos((prev)=>[...prev, {task: val, done: false}]);
  }
  const del=(deltask)=>{
    // filter
    setTodos((prevtodos)=>prevtodos.filter((todo)=>todo.task!==deltask.task))
  }
  const mark=(marktask)=>{
    // ( { ...todos, done: '''' } )
    setTodos((prevtodos)=>
      prevtodos.map((todo)=>({...todo, done: (todo.task===marktask.task? !todo.done : todo.done)}))
    )
  }
  console.log(todos)
  return (
    <>
      <h1>todo-list</h1>
      <TodoForm add={add}/>
      <TodoList del={del} mark={mark} todos={todos}/>
    </>
  );
}

export default App;
