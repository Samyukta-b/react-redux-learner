// ============================================================
// COUNTER SLICE — A "Slice" of Redux State
// ============================================================
//
// WHAT IS A SLICE?
// Redux Toolkit introduced "slices" to simplify Redux.
// A slice bundles together three things that belong to one feature:
//   1. INITIAL STATE — what does this data look like when the app first loads?
//   2. REDUCERS — functions that describe HOW the state changes
//   3. ACTIONS — the "commands" that trigger those state changes
//
// Before Redux Toolkit, you had to write these in 3 separate files.
// Now they live together in one "slice" file. Much cleaner!
//
// WHAT IS A REDUCER?
// A reducer is a PURE FUNCTION (no side effects, no randomness).
// It takes two things: (currentState, action) → and returns the NEW state.
//
// Think of it like a BANK TELLER:
//   - You (the action) say: "I want to deposit $50" (increment)
//   - The teller (reducer) looks at your balance (current state)
//   - The teller updates your balance (returns new state)
//   - The bank records (store) the new balance
//
// IMPORTANT: Reducers should NEVER modify state directly.
// Redux Toolkit uses Immer under the hood, which lets you WRITE
// code that looks like mutation but is actually creating new state safely.
// ============================================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { CounterState } from '../../types'

// STEP 1: Define the initial state
// This is what the counter looks like when the app first loads
const initialState: CounterState = {
  value: 0,   // Counter starts at 0
  step: 1,    // Each click changes the value by 1
}

// STEP 2: Create the slice using createSlice
const counterSlice = createSlice({
  name: 'counter', // The name of this slice — used in action type strings like "counter/increment"
  initialState,    // The initial state we defined above
  reducers: {
    // Each key here becomes BOTH a reducer function AND an action creator

    // INCREMENT: Add the step value to the current count
    // 'state' here is the CURRENT state of this slice (not the whole store)
    increment: (state) => {
      state.value += state.step  // Looks like mutation, but Redux Toolkit makes it safe!
    },

    // DECREMENT: Subtract the step value from the current count
    decrement: (state) => {
      state.value -= state.step
    },

    // RESET: Set the counter back to 0
    reset: (state) => {
      state.value = 0
    },

    // SET_STEP: Change the step size
    // PayloadAction<number> means this action carries a number as its "payload"
    // The "payload" is the extra data that comes with an action
    // e.g., dispatch(setStep(5)) — the payload is 5
    setStep: (state, action: PayloadAction<number>) => {
      state.step = action.payload  // action.payload = the number we passed in
    },

    // INCREMENT_BY: Add a specific amount (passed in the action payload)
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload
    },
  },
})

// STEP 3: Export the action creators
// createSlice automatically created these functions for us!
// When a component calls dispatch(increment()), it sends:
//   { type: 'counter/increment' } to the store
export const { increment, decrement, reset, setStep, incrementByAmount } = counterSlice.actions

// STEP 4: Export the reducer
// This is what gets registered in store/index.ts
export default counterSlice.reducer
