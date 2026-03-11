// ============================================================
// APP.TSX — The Root Component
// ============================================================
//
// WHAT IS APP.TSX?
// This is the TOP-LEVEL component — the "trunk" of your component tree.
// Every other component is a "branch" that hangs off App.
//
// COMPONENT TREE VISUALIZATION:
//   <App>                    ← You are here
//     <header>
//       [shows logged-in user from Redux]
//     </header>
//     <main>
//       <Counter />           ← reads counter.value, counter.step from Redux
//       <TodoList />          ← reads todos.items, todos.filter from Redux
//       <UserCard />          ← reads user.currentUser, user.isLoggedIn from Redux
//     </main>
//     <StateInspector />     ← reads ALL state from Redux (live view!)
//   </App>
//
// NOTICE: App itself also reads from Redux (for the header user pill).
// This shows that state can be read by ANY component at ANY level of the tree.
// ============================================================

import Counter  from './components/Counter/Counter'
import TodoList from './components/TodoList/TodoList'
import UserCard from './components/UserCard/UserCard'
import { useAppSelector } from './hooks/redux'
import { store } from './store'
import { useEffect, useState } from 'react'
import styles from './App.module.scss'

// ---- STATE INSPECTOR ----
// This component shows the raw Redux state live in the UI.
// It's purely for learning — so you can SEE state change in real time!
function StateInspector() {
  // useState to force re-renders when state changes
  const [stateSnapshot, setStateSnapshot] = useState(() => store.getState())

  useEffect(() => {
    // store.subscribe() calls our callback whenever Redux state changes
    // Returns an "unsubscribe" function we call on cleanup
    const unsubscribe = store.subscribe(() => {
      setStateSnapshot(store.getState())
    })
    return unsubscribe // Cleanup: stop listening when this component unmounts
  }, []) // Empty array = run this effect only ONCE when component mounts

  return (
    <div className={styles.inspector}>
      <h3 className={styles.inspectorTitle}>
        <span className={styles.inspectorDot} />
        Live Redux State Inspector
      </h3>
      <p className={styles.inspectorNote}>
        Interact with the components above and watch this update in real time.
        This is your entire Redux store — visible to any component that needs it.
      </p>
      <pre className={styles.codeBlock}>
        {JSON.stringify(stateSnapshot, null, 2)}
      </pre>
    </div>
  )
}

// ---- MAIN APP COMPONENT ----
function App() {
  // Even App reads from Redux (for the header)
  const currentUser = useAppSelector(state => state.user.currentUser)
  const isLoggedIn  = useAppSelector(state => state.user.isLoggedIn)

  return (
    <div className={styles.app}>

      {/* ---- HEADER ---- */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>⚛</div>
          <div className={styles.logoText}>
            React Redux Starter
            <span>with Vite + TypeScript + SCSS</span>
          </div>
        </div>

        <div className={styles.headerMeta}>
          {/* Tech stack badges */}
          <div className={styles.techBadges}>
            <span className={`${styles.badge} ${styles.react}`}>React 19</span>
            <span className={`${styles.badge} ${styles.redux}`}>Redux</span>
            <span className={`${styles.badge} ${styles.ts}`}>TypeScript</span>
            <span className={`${styles.badge} ${styles.vite}`}>Vite</span>
            <span className={`${styles.badge} ${styles.scss}`}>SCSS Modules</span>
          </div>

          {/* Show user pill only when logged in — cross-component state! */}
          {isLoggedIn && currentUser && (
            <div className={styles.userPill}>
              <span className={styles.userDot} />
              {currentUser.name}
            </div>
          )}
        </div>
      </header>

      {/* ---- MAIN CONTENT ---- */}
      <main className={styles.main}>
        {/* HERO SECTION */}
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>
            React + Redux,<br />Demystified
          </h1>
          <p className={styles.heroSubtitle}>
            A fully annotated starter app. Every file, every line, every concept
            explained in plain English. Start here, build anything.
          </p>
          {/* Architecture flow diagram */}
          <div className={styles.architectureDiagram}>
            <span className={styles.node}>Component</span>
            <span className={styles.arrow}>→ dispatch() →</span>
            <span className={styles.node}>Action</span>
            <span className={styles.arrow}>→ Reducer →</span>
            <span className={styles.node}>Store</span>
            <span className={styles.arrow}>→ useSelector →</span>
            <span className={styles.node}>Re-render</span>
          </div>
        </div>

        {/* COMPONENT GRID — 3 columns on desktop, 1 on mobile */}
        <div className={styles.grid}>
          <Counter />
          <TodoList />
          <UserCard />
        </div>

        {/* LIVE STATE INSPECTOR — educational tool */}
        <StateInspector />
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>
          Edit any file in <code>src/</code> and the browser hot-reloads instantly.
          Start with <code>src/store/slices/</code> to add new state,
          or <code>src/components/</code> to add new UI.
        </p>
      </footer>

    </div>
  )
}

export default App
