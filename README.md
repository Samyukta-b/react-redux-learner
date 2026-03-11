# React + Redux + TypeScript + Vite + SCSS
## A Complete Beginner's Guide — From Zero to Running

---

## 📦 Quick Start (Get It Running in 3 Commands)

```bash
# 1. Install all dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open your browser to the URL shown (usually http://localhost:5173)
```

That's it! The app is live. Edit any file and the browser updates **instantly** (Hot Module Replacement).

---

## 🗂️ Project Structure Explained

```
react-redux-app/
│
├── index.html                  ← The ONE HTML file. React fills <div id="root">
├── vite.config.ts              ← Build tool config (teaches Vite to understand JSX/TS)
├── tsconfig.json               ← TypeScript config (rules for type checking)
├── package.json                ← Dependencies list + npm scripts
│
└── src/                        ← ALL your code lives here
    ├── main.tsx                ← ENTRY POINT: mounts React into the HTML
    ├── App.tsx                 ← ROOT COMPONENT: the top of your UI tree
    ├── App.module.scss         ← Scoped styles for App (no global conflicts!)
    │
    ├── types/
    │   └── index.ts            ← TypeScript interfaces (shapes of your data)
    │
    ├── store/
    │   ├── index.ts            ← THE REDUX STORE (global data warehouse)
    │   └── slices/
    │       ├── counterSlice.ts ← Counter feature: state + reducers + actions
    │       ├── todoSlice.ts    ← Todo feature: state + reducers + actions
    │       └── userSlice.ts    ← User/auth feature: state + reducers + actions
    │
    ├── hooks/
    │   └── redux.ts            ← Typed versions of useSelector + useDispatch
    │
    ├── components/
    │   ├── Counter/
    │   │   ├── Counter.tsx     ← Counter UI component
    │   │   └── Counter.module.scss
    │   ├── TodoList/
    │   │   ├── TodoList.tsx    ← Todo list UI component
    │   │   └── TodoList.module.scss
    │   └── UserCard/
    │       ├── UserCard.tsx    ← User/auth UI component
    │       └── UserCard.module.scss
    │
    └── styles/
        ├── _variables.scss     ← SCSS variables, mixins (shared design tokens)
        └── global.scss         ← ONLY global styles (browser reset + base typography)
```

---

## 🧠 How Everything Connects — The Mental Model

### The 30-Second Version

Your app has **two worlds**:

| World | What it is | Example |
|-------|-----------|---------|
| **UI** (Components) | What the user sees and clicks | Buttons, inputs, text |
| **State** (Redux Store) | The app's memory | Counter value, todo list, logged-in user |

**The rule:** Components don't talk to each other directly. Instead:
- A component **reads** data from the store (`useSelector`)
- A component **writes** to the store by dispatching an action (`dispatch`)
- The store updates, and every component that reads that data **re-renders automatically**

```
┌─────────────────────────────────────────────┐
│                Redux Store                   │
│  { counter: {value:0}, todos: [...], ... }  │
└──────────┬────────────────────┬─────────────┘
           │ useSelector (READ) │ dispatch (WRITE)
           ▼                    ▲
┌──────────────────────────────────────────────┐
│              React Components                │
│   <Counter>  <TodoList>  <UserCard>          │
└──────────────────────────────────────────────┘
           │ User interaction (click, type)
           ▼
       dispatch(someAction())
```

---

## 🔧 The Technology Stack Explained

### 1. React — The UI Library

React lets you build UIs as **components** — reusable pieces of UI that are just JavaScript functions returning HTML-like code (JSX).

```tsx
// A simple React component
function Greeting() {
  return <h1>Hello, World!</h1>  // This is JSX — looks like HTML, is actually JS
}
```

**Key concept: When state changes, React automatically updates the UI.** You never manually manipulate the DOM.

### 2. TypeScript — Type Safety

TypeScript is JavaScript + type annotations. It catches bugs *before you run the code*.

```ts
// Without TypeScript (JavaScript)
function greet(name) {           // What if name is a number? Allowed!
  return "Hello " + name
}

// With TypeScript
function greet(name: string) {   // ❌ Error if you pass a number!
  return "Hello " + name
}
```

### 3. Vite — The Build Tool

Browsers can't run TypeScript or JSX natively. Vite:
- **In development**: runs a lightning-fast dev server with hot reload
- **In production**: bundles all your files into optimized HTML/CSS/JS

Think of Vite as the **translator + bundler** between your modern code and the browser.

### 4. Redux Toolkit — State Management

Redux is a **global state manager**. Instead of passing data between components through props, all shared data lives in one central "store".

The 3-part Redux cycle:
```
Action → Reducer → Store → Component re-renders
```

| Term | Analogy | What it does |
|------|---------|-------------|
| **Store** | A Google Sheet | Holds all shared app data |
| **Action** | A request/message | Says *what* should change |
| **Reducer** | Business logic | Says *how* state changes |
| **Slice** | One Sheet tab | Groups related state + reducers |
| **dispatch()** | Submitting the request | Sends an action to the store |
| **useSelector()** | Reading from the sheet | Reads data from the store |

### 5. SCSS Modules — Conflict-Free Styling

Regular CSS has a **global namespace problem**:
```css
/* Component A */          /* Component B — CONFLICT! */
.button { color: red; }    .button { color: blue; }
```

SCSS Modules solve this by auto-generating **unique class names**:
```scss
/* Counter.module.scss */
.button { ... }
/* Becomes → Counter_button__xKf2a in the browser */

/* TodoList.module.scss */
.button { ... }
/* Becomes → TodoList_button__p3Lm9 in the browser */
```

No conflicts. Ever. Automatic.

---

## 📐 How Redux Works in This App (Step by Step)

### Example: User clicks "+ Add 1" on the counter

```
1. User clicks button in Counter.tsx
   │
   ▼
2. onClick fires: dispatch(increment())
   │   (increment() creates { type: 'counter/increment' })
   │
   ▼
3. Action { type: 'counter/increment' } is sent to the Redux store
   │
   ▼
4. Redux calls the counterReducer with (currentState, action)
   │   currentState.value = 0
   │   action.type = 'counter/increment'
   │
   ▼
5. Reducer runs:  state.value += state.step  →  value becomes 1
   │
   ▼
6. Store updates: { counter: { value: 1, step: 1 } }
   │
   ▼
7. useAppSelector(state => state.counter.value) detects change
   │
   ▼
8. Counter component re-renders, showing "1" on screen
```

### Example: User adds a todo

```tsx
// In TodoList.tsx
dispatch(addTodo("Buy groceries"))
// Creates: { type: 'todos/addTodo', payload: "Buy groceries" }

// In todoSlice.ts, the reducer:
addTodo: (state, action) => {
  state.items.push({ id: Date.now(), text: action.payload, completed: false })
}
// payload = "Buy groceries"
```

---

## 🎨 SCSS Architecture — Zero Global Conflicts

### Rule: Only `global.scss` touches the global namespace

| File | Scope | What goes in it |
|------|-------|----------------|
| `styles/global.scss` | Global | Browser resets, `body`, `html`, `#root` ONLY |
| `styles/_variables.scss` | Imported | Colors, spacing, mixins — no CSS output |
| `Component.module.scss` | Scoped | ALL component-specific styles |

### How to use SCSS variables in a module:

```scss
/* In any *.module.scss file */
@use '../../styles/variables' as *;   /* Import variables */

.myComponent {
  color: $color-primary;              /* Use any variable */
  @include card;                      /* Use any mixin */
  padding: $space-4;
}
```

### How to use CSS Modules in a component:

```tsx
import styles from './MyComponent.module.scss'

function MyComponent() {
  return (
    <div className={styles.myComponent}>    {/* styles.myComponent = unique class */}
      <button className={styles.btn}>Click</button>
    </div>
  )
}
```

---

## 🪝 Hooks Reference

### `useAppSelector` — Read from store
```tsx
// Get a specific value
const count = useAppSelector(state => state.counter.value)

// Get a whole slice
const todos = useAppSelector(state => state.todos.items)

// Compute/derive values
const activeTodos = useAppSelector(state =>
  state.todos.items.filter(t => !t.completed)
)
```

### `useAppDispatch` — Write to store
```tsx
const dispatch = useAppDispatch()

// No payload (simple action)
dispatch(increment())
dispatch(reset())
dispatch(logout())

// With payload (data)
dispatch(setStep(5))               // number payload
dispatch(addTodo("New task"))      // string payload
dispatch(login({ id: 1, name: "Sam", email: "sam@x.com", role: "admin" }))  // object payload
```

### `useState` — Local component state
```tsx
// For data only THIS component needs
const [inputText, setInputText] = useState('')
const [isOpen, setIsOpen] = useState(false)
const [count, setCount] = useState(0)

// Update it
setInputText('hello')  // component re-renders with new value
```

---

## 🚀 How to Extend This App

### Add a new Redux slice (new feature):

```ts
// 1. Create src/store/slices/cartSlice.ts
import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], total: 0 },
  reducers: {
    addItem: (state, action) => { state.items.push(action.payload) },
    removeItem: (state, action) => { /* ... */ }
  }
})

export const { addItem, removeItem } = cartSlice.actions
export default cartSlice.reducer

// 2. Register in src/store/index.ts
import cartReducer from './slices/cartSlice'
export const store = configureStore({
  reducer: { cart: cartReducer, /* ...existing */ }
})

// 3. Use in any component
const items = useAppSelector(state => state.cart.items)
dispatch(addItem({ id: 1, name: 'Widget', price: 9.99 }))
```

### Add a new component:

```bash
mkdir src/components/MyFeature
touch src/components/MyFeature/MyFeature.tsx
touch src/components/MyFeature/MyFeature.module.scss
```

---

## 📋 All NPM Scripts

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start development server (localhost:5173) |
| `npm run build` | Build for production (output to `dist/`) |
| `npm run preview` | Preview the production build locally |

---

## 🔑 Key Concepts Summary

| Concept | Simple Explanation |
|---------|-------------------|
| **Component** | A function that returns UI (JSX). The building block of React. |
| **Props** | Data passed from parent to child component (read-only). |
| **State** | Data a component (or the store) remembers and can change. |
| **useState** | Hook for LOCAL state — only this component uses it. |
| **Redux Store** | Global state warehouse — any component can read/write. |
| **Slice** | A section of the Redux store for one feature. |
| **Action** | A message saying what should change (e.g., `{type: 'increment'}`). |
| **Reducer** | A function that produces new state based on an action. |
| **dispatch** | The function you call to send an action to the Redux store. |
| **useSelector** | Hook to read data from the Redux store. |
| **JSX** | HTML-like syntax in JavaScript files. Compiled by Vite. |
| **TypeScript** | JavaScript + type annotations. Catches bugs before runtime. |
| **Vite** | Build tool: dev server + bundler + TypeScript compiler. |
| **SCSS Module** | Scoped CSS file (*.module.scss) — zero global conflicts. |
| **Hot Reload** | Browser updates instantly when you save a file (no refresh). |

---

*Built with ❤️ as a learning resource. Every file in this project is heavily commented — read the source code!*
