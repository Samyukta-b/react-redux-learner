// ============================================================
// TODO SLICE — Managing a List of Items in Redux
// ============================================================
//
// This slice manages a list of todo items.
// It shows how Redux handles MORE COMPLEX state — arrays of objects.
//
// Key concepts demonstrated here:
//  - Managing arrays in Redux state
//  - Generating unique IDs for items
//  - Filtering / finding items in state
//  - Toggling boolean values
// ============================================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { TodoState, Todo } from '../../types'

const initialState: TodoState = {
  items: [
    // Pre-loaded with a couple of example todos so the app isn't empty
    { id: 1, text: 'Learn React basics', completed: true },
    { id: 2, text: 'Understand Redux state management', completed: false },
    { id: 3, text: 'Build something awesome!', completed: false },
  ],
  filter: 'all', // Show all todos by default
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // ADD A NEW TODO
    // PayloadAction<string> means we're sending the text of the new todo as the payload
    addTodo: (state, action: PayloadAction<string>) => {
      const newTodo: Todo = {
        // Generate a unique ID using timestamp + random number
        // In a real app, IDs would come from a database
        id: Date.now() + Math.floor(Math.random() * 1000),
        text: action.payload,  // The text the user typed
        completed: false,      // New todos start as not completed
      }
      state.items.push(newTodo) // .push() is normally mutation, but Redux Toolkit makes it safe
    },

    // TOGGLE A TODO'S COMPLETED STATUS
    // We send the todo's ID as the payload so we know WHICH todo to toggle
    toggleTodo: (state, action: PayloadAction<number>) => {
      // .find() searches through the array to find the todo with this ID
      const todo = state.items.find(item => item.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed // Flip: true → false, or false → true
      }
    },

    // REMOVE A TODO
    removeTodo: (state, action: PayloadAction<number>) => {
      // .filter() creates a NEW array with only the items that DON'T match the ID
      // This effectively "removes" the todo we don't want
      state.items = state.items.filter(item => item.id !== action.payload)
    },

    // EDIT A TODO'S TEXT
    // We need both the ID (which todo?) and the new text (what to change it to?)
    // So we send an object as the payload with both pieces of data
    editTodo: (state, action: PayloadAction<{ id: number; text: string }>) => {
      const todo = state.items.find(item => item.id === action.payload.id)
      if (todo) {
        todo.text = action.payload.text
      }
    },

    // CLEAR ALL COMPLETED TODOS
    clearCompleted: (state) => {
      state.items = state.items.filter(item => !item.completed)
    },

    // SET THE FILTER (show all, only active, or only completed)
    setFilter: (state, action: PayloadAction<TodoState['filter']>) => {
      state.filter = action.payload
    },
  },
})

export const { addTodo, toggleTodo, removeTodo, editTodo, clearCompleted, setFilter } = todoSlice.actions
export default todoSlice.reducer
