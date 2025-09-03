import React from 'react'
import { useState } from 'react';
import { useTodoStore } from '../store/todo.store';
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
const TodoInput = () => {
    const [task,setTask]=useState("");
    const addTask = useTodoStore((state)=> state.addTodo);
    const handleAdd = () => {
        if(task.trim()){
            addTask(task);
            setTask("");
        }
    }
  return (
    <div className="todo-input">
      <Input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="add a task"
      />
      {/* <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="add a task"
      /> */}
      <Button variant="outline" onClick={handleAdd}>Add</Button>
    </div>
  );
}

export default TodoInput
