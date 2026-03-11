// ============================================================
// MAIN.TSX — The Application Entry Point
// ============================================================
//
// This is WHERE EVERYTHING COMES TOGETHER.
// It's the very first file that runs when your app loads.
//
// WHAT HAPPENS HERE (in order):
//
//   1. Import React — the library that lets us write components
//   2. Import ReactDOM — the library that connects React to the browser DOM
//   3. Import Provider — the Redux "wrapper" that makes the store accessible
//   4. Import store — your configured Redux store (the global data warehouse)
//   5. Import App — your root component (the top of your component tree)
//   6. Import global styles — the one global CSS file (resets + base typography)
//   7. Mount everything: inject the React app into the HTML's <div id="root">
//
// WHAT IS THE PROVIDER?
// The <Provider store={store}> component wraps your entire app.
// It makes the Redux store available to EVERY component inside it.
// Without Provider, useSelector and useDispatch wouldn't work at all.
//
// Think of Provider as a "magic bubble" — every component inside
// the bubble can see and interact with the Redux store.
//
// HIERARCHY:
//   index.html → <div id="root">
//       ↓
//   main.tsx → ReactDOM.createRoot(root).render(...)
//       ↓
//   <Provider store={store}>   ← Redux bubble starts here
//       ↓
//   <App />                    ← Your entire UI lives here
//       ↓
//   <Counter /> <TodoList /> <UserCard />  ← Can all access Redux store
// ============================================================

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store'
import App from './App'

// Import the one global stylesheet (resets + base styles)
import './styles/global.scss'

// Find the <div id="root"> element in index.html
const rootElement = document.getElementById('root')

// TypeScript guard: throw a helpful error if the element doesn't exist
// (This would be a bug in index.html, not your code)
if (!rootElement) {
  throw new Error(
    'Root element not found! Make sure index.html has a <div id="root">.'
  )
}

// Create a React root (React 19+ API) and render the app
createRoot(rootElement).render(
  // StrictMode is a development tool that:
  //   - Highlights potential problems in your app
  //   - Runs effects twice in development to catch bugs
  //   - Does NOT affect production builds
  <StrictMode>
    {/* Provider makes the Redux store available to ALL components below */}
    <Provider store={store}>
      {/* App is the root of your component tree — everything else is inside */}
      <App />
    </Provider>
  </StrictMode>
)
