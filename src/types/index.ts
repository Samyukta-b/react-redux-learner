// ============================================================
// TYPESCRIPT TYPES & INTERFACES
// ============================================================
// TypeScript adds "types" to JavaScript. A type is a CONTRACT
// that says: "This variable MUST have this exact shape."
//
// WHY DO THIS? Without types, JavaScript lets you do anything:
//   let user = { name: "Sam" }
//   user.age = "hello"  // No error! But "hello" is not an age!
//
// With TypeScript:
//   const user: User = { name: "Sam" }
//   user.age = "hello"  // ❌ ERROR: age must be a number!
//
// This catches bugs BEFORE you even run the code.
// ============================================================

// ---- INTERFACES ----
// An interface describes the "shape" of an object.
// It's like a blueprint that says what properties an object MUST have.

export interface Todo {
  id: number         // Every todo needs a unique number ID
  text: string       // The actual text of the todo item
  completed: boolean // Is it done (true) or not done (false)?
}

export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'viewer' // Union type: role can ONLY be one of these two strings
}

// ---- STATE INTERFACES ----
// These describe what each Redux "slice" of state looks like.
// Think of these as the shape of each "drawer" in your global storage cabinet.

export interface CounterState {
  value: number      // The current count number
  step: number       // How much to increment/decrement by
}

export interface TodoState {
  items: Todo[]      // An array (list) of Todo objects
  filter: 'all' | 'active' | 'completed' // Which todos to show
}

export interface UserState {
  currentUser: User | null  // Either a User object, or null if no one is logged in
  isLoggedIn: boolean
}
