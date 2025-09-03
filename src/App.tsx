import { useState } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {

  return (
    <>
      <div className='container'>
        <h2 className=' mb-3'>Todo List</h2>
        <TodoInput />
        <TodoList />
      </div>
    </>
  )
}

export default App
