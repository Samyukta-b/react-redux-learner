// ============================================================
// COUNTER COMPONENT
// ============================================================
//
// WHAT IS A COMPONENT?
// A component is a reusable piece of UI — like a LEGO brick.
// It's a JavaScript function that returns HTML-like code (called JSX).
//
// React apps are made of components nested inside other components:
//   <App>
//     <Counter />       ← this file!
//     <TodoList />
//     <UserCard />
//   </App>
//
// HOW DOES THIS COMPONENT CONNECT TO REDUX?
//
//   1. useAppSelector → READS from the Redux store
//      It's like asking: "Hey store, what's the current counter value?"
//      When that value changes, React automatically re-renders this component.
//
//   2. useAppDispatch → Gets the dispatch function
//      dispatch() is how you SEND actions to the store.
//      It's like handing a note to the bank teller.
//
//   3. dispatch(increment()) → Sends an action to the store
//      Redux finds the matching reducer → updates the state → component re-renders
//
// COMPLETE FLOW DIAGRAM:
//   User clicks "+" button
//     → onClick fires → dispatch(increment())
//     → Action { type: 'counter/increment' } sent to store
//     → counterSlice reducer runs: state.value += state.step
//     → Store state updates: { value: 1, step: 1 }
//     → useAppSelector detects change → component re-renders
//     → New value (1) displayed on screen
// ============================================================

import { useAppSelector, useAppDispatch } from '../../hooks/redux'
import { increment, decrement, reset, setStep } from '../../store/slices/counterSlice'
import styles from './Counter.module.scss'

// The component is a TypeScript function that returns JSX
// No props needed — all data comes from Redux store
function Counter() {
  // ---- READING FROM THE STORE ----
  // useAppSelector takes a "selector function" as its argument
  // The selector function receives the ENTIRE state and returns just what we need
  // state.counter.value → reads the 'counter' slice → reads the 'value' property
  const count = useAppSelector(state => state.counter.value)
  const step  = useAppSelector(state => state.counter.step)

  // ---- WRITING TO THE STORE ----
  // dispatch is the function we call to send actions to Redux
  const dispatch = useAppDispatch()

  // Dynamic class based on count value — positive = green, negative = red
  const valueClass = [
    styles.value,
    count > 0 ? styles.positive : '',
    count < 0 ? styles.negative : '',
  ].join(' ')

  return (
    // JSX looks like HTML but it's actually JavaScript.
    // Differences from HTML:
    //   - className instead of class (class is a reserved JS word)
    //   - onClick instead of onclick
    //   - {} curly braces to embed JavaScript expressions
    <div className={styles.counter}>
      <h2 className={styles.title}>Counter</h2>

      <div className={styles.display}>
        {/* className is applied dynamically based on count value */}
        <span className={valueClass}>{count}</span>
        <p className={styles.stepLabel}>step: ±{step}</p>
      </div>

      <div className={styles.controls}>
        {/* dispatch(increment()) sends the increment action to the Redux store */}
        <button
          className={`${styles.btn} ${styles.btnPrimary}`}
          onClick={() => dispatch(increment())}
          aria-label="Increment counter"
        >
          + Add {step}
        </button>

        <button
          className={`${styles.btn} ${styles.btnSecondary}`}
          onClick={() => dispatch(decrement())}
          aria-label="Decrement counter"
        >
          − Sub {step}
        </button>

        <button
          className={`${styles.btn} ${styles.btnDanger}`}
          onClick={() => dispatch(reset())}
          aria-label="Reset counter"
        >
          Reset
        </button>
      </div>

      <div className={styles.stepControl}>
        <label htmlFor="step-input">Step size:</label>
        <input
          id="step-input"
          type="number"
          min={1}
          max={100}
          value={step}
          className={styles.stepInput}
          // onChange fires every time the input value changes
          // e.target.value is the new value (as a string)
          // Number() converts string to number (TypeScript requires this!)
          onChange={(e) => dispatch(setStep(Number(e.target.value)))}
        />
      </div>
    </div>
  )
}

export default Counter
