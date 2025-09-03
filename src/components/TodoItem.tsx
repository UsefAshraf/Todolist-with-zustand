import { useState, useRef, useEffect } from "react"
import { useTodoStore } from "../store/todo.store"
import type { Todo } from "../store/todo.store"
import { Input } from "@/components/ui/input"

export default function TodoItem({ todo }: { todo: Todo }) {
  const { removeTodo, toggleTodo, updateTodo } = useTodoStore()
  const [isEditing, setIsEditing] = useState(false)
  const [newText, setNewText] = useState(todo.text)

  // 👇 ref for the input
  const inputRef = useRef<HTMLInputElement>(null)

  // 👇 focus when editing mode turns on
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isEditing])

  const handleUpdate = () => {
    updateTodo(todo.id, newText)
    setIsEditing(false)
  }

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {isEditing ? (
        <Input
          ref={inputRef} // 👈 focus will work here
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="border-2"
        />
      ) : (
        <span
          style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        >
          {todo.text}
        </span>
      )}

      {isEditing ? (
        <button onClick={handleUpdate}>Save</button>
      ) : (
        <button onClick={() => setIsEditing(true)}>Edit</button>
      )}
      <button onClick={() => removeTodo(todo.id)}>Remove</button>
    </li>
  )
}
