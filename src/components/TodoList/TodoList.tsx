// ============================================================
// TODOLIST COMPONENT
// ============================================================
//
// This component demonstrates:
//   1. Reading an ARRAY from Redux state
//   2. Derived/computed state (filtering todos without storing filtered list)
//   3. Local component state (useState) vs global Redux state
//   4. Dispatching actions with payloads
//   5. Conditional rendering (showing different UI based on state)
//
// WHEN TO USE useState vs Redux?
//   - useState: Data only THIS component needs (e.g., "what's in the text input right now?")
//   - Redux:    Data SHARED across components (e.g., "what todos exist?")
//
// The text input value here is LOCAL state (useState) because no other
// component cares what's being typed. But the todos list is GLOBAL state
// (Redux) because multiple components could theoretically show the count.
// ============================================================

import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../hooks/redux'
import {
  addTodo,
  toggleTodo,
  removeTodo,
  clearCompleted,
  setFilter,
} from '../../store/slices/todoSlice'
import styles from './TodoList.module.scss'

function TodoList() {
  // LOCAL STATE: Only this component needs to know what's typed in the input
  // useState<string>('') creates a state variable 'inputText' starting as ''
  // setInputText is the function to UPDATE inputText
  const [inputText, setInputText] = useState<string>('')

  // GLOBAL STATE: Read todos and filter from Redux store
  const items  = useAppSelector(state => state.todos.items)
  const filter = useAppSelector(state => state.todos.filter)
  const dispatch = useAppDispatch()

  // DERIVED STATE: Computed from existing state — NO need to store in Redux!
  // This recalculates every time items or filter changes
  const filteredItems = items.filter(todo => {
    if (filter === 'active')    return !todo.completed
    if (filter === 'completed') return todo.completed
    return true // 'all' — return everything
  })

  const activeCount    = items.filter(t => !t.completed).length
  const completedCount = items.filter(t =>  t.completed).length

  // This function runs when the user submits a new todo
  const handleAddTodo = () => {
    const trimmed = inputText.trim() // Remove whitespace from start/end
    if (!trimmed) return             // Don't add empty todos
    dispatch(addTodo(trimmed))       // Send action to Redux store
    setInputText('')                 // Clear the input (local state)
  }

  // Allow pressing Enter to submit (better UX)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAddTodo()
  }

  return (
    <div className={styles.todoList}>
      <div className={styles.header}>
        <h2 className={styles.title}>Todo List</h2>
        <span className={styles.stats}>
          {activeCount} remaining / {items.length} total
        </span>
      </div>

      {/* INPUT FORM */}
      <div className={styles.addForm}>
        <input
          type="text"
          value={inputText}           // Controlled input: value tied to state
          onChange={e => setInputText(e.target.value)} // Update state on every keystroke
          onKeyDown={handleKeyDown}
          placeholder="What needs to be done?"
          className={styles.input}
          aria-label="New todo text"
        />
        <button
          onClick={handleAddTodo}
          className={styles.addBtn}
        >
          Add Todo
        </button>
      </div>

      {/* FILTER BUTTONS */}
      <div className={styles.filters} role="group" aria-label="Filter todos">
        {(['all', 'active', 'completed'] as const).map(f => (
          // .map() is JavaScript's way to loop and create elements
          // For each filter option, we create a button
          <button
            key={f}                   // React needs a unique 'key' on list items
            onClick={() => dispatch(setFilter(f))}
            className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
            aria-pressed={filter === f}
          >
            {/* Capitalize first letter: 'all' → 'All' */}
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* TODO LIST */}
      <ul className={styles.list} aria-label="Todo items">
        {filteredItems.length === 0 ? (
          // CONDITIONAL RENDERING: Show empty state if no items match filter
          <li className={styles.emptyState}>
            {filter === 'completed' ? 'No completed tasks yet' : 'Nothing to do! Add a task above ↑'}
          </li>
        ) : (
          // Otherwise, render each todo item
          filteredItems.map(todo => (
            <li
              key={todo.id}
              className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
            >
              {/* Checkbox toggles the todo's completed status */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                className={styles.checkbox}
                aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
              />

              <span className={styles.todoText}>{todo.text}</span>

              {/* Delete button — dispatches removeTodo with this todo's id */}
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className={styles.deleteBtn}
                aria-label={`Delete "${todo.text}"`}
              >
                ×
              </button>
            </li>
          ))
        )}
      </ul>

      {/* FOOTER */}
      <div className={styles.footer}>
        <span className={styles.footerText}>
          {completedCount} completed
        </span>
        {completedCount > 0 && (
          // Conditional rendering: Only show "Clear completed" if there are completed todos
          <button
            onClick={() => dispatch(clearCompleted())}
            className={styles.clearBtn}
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  )
}

export default TodoList
