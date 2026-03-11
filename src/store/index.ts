// ============================================================
// THE REDUX STORE — Your App's "Single Source of Truth"
// ============================================================
//
// WHAT IS STATE?
// State = any data your app needs to remember and display.
// Examples: "Is the user logged in?", "What items are in the cart?",
//           "What number is the counter at?"
//
// WHY REDUX?
// In a small app, each component can remember its own data using useState().
// But in a bigger app, components need to SHARE data:
//   - The navbar needs to know if the user is logged in
//   - The profile page needs the user's name
//   - The cart icon needs to know how many items are in the cart
//
// Without Redux, you'd have to "pass" this data down through every
// component in between (called "prop drilling") — messy and hard to maintain.
//
// REDUX SOLVES THIS with a single "global store" — a central place where
// ALL shared data lives. Any component can read from or write to this store
// directly, no matter how deeply nested it is.
//
// ANALOGY: Think of Redux as a GOOGLE SHEET that everyone in your app
// can read from and write to. Components don't need to pass data to each
// other — they just look up the sheet directly.
//
// FLOW OF DATA IN REDUX:
//
//   User clicks button
//        ↓
//   Component dispatches an ACTION  (e.g., { type: 'counter/increment' })
//        ↓
//   ACTION travels to the REDUCER   (a function that says "when I see this action, update state like this")
//        ↓
//   STORE updates its STATE
//        ↓
//   All components that READ that state automatically RE-RENDER
//
// ============================================================

import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './slices/counterSlice'
import todoReducer from './slices/todoSlice'
import userReducer from './slices/userSlice'

// configureStore creates the Redux store.
// We tell it which "slices" of state exist by providing reducers.
// Each reducer manages one section (slice) of the global state.
export const store = configureStore({
  reducer: {
    // "counter" is the KEY — this is how components access this slice of state
    // counterReducer is the FUNCTION that knows how to update counter state
    counter: counterReducer,
    todos: todoReducer,
    user: userReducer,
  },
})

// ============================================================
// TYPE EXPORTS — TypeScript magic for type-safe Redux
// ============================================================
// These two lines create TypeScript types automatically from our store.
// This means TypeScript knows EXACTLY what shape our state is.

// RootState = the shape of the ENTIRE store state
// e.g., { counter: { value: 0, step: 1 }, todos: { items: [], filter: 'all' }, ... }
export type RootState = ReturnType<typeof store.getState>

// AppDispatch = the type of the dispatch function
// This lets TypeScript validate that you're dispatching valid actions
export type AppDispatch = typeof store.dispatch
