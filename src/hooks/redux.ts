// ============================================================
// CUSTOM TYPED HOOKS
// ============================================================
//
// WHAT IS A HOOK?
// Hooks are special React functions that let components "hook into"
// React features. They always start with "use".
//
// Built-in hooks:
//   - useState()   → lets a component remember its own local data
//   - useEffect()  → run code when component mounts/updates/unmounts
//
// Redux hooks:
//   - useSelector()  → READ data from the Redux store
//   - useDispatch()  → WRITE/trigger changes to the Redux store
//
// WHY CREATE CUSTOM TYPED VERSIONS?
// The default useSelector and useDispatch from react-redux don't
// know about OUR specific store's shape. We create these typed versions
// so TypeScript can give us autocomplete and type-checking.
//
// USAGE IN A COMPONENT:
//   import { useAppSelector, useAppDispatch } from '../hooks/redux'
//
//   // READ: get the counter value from the store
//   const count = useAppSelector(state => state.counter.value)
//
//   // WRITE: get the dispatch function to send actions
//   const dispatch = useAppDispatch()
//   dispatch(increment())  // Now TypeScript validates this action!
// ============================================================

import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store'

// useAppDispatch: typed version of useDispatch
// Now TypeScript knows EXACTLY what kind of actions you're allowed to dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()

// useAppSelector: typed version of useSelector
// Now TypeScript knows the shape of state, so you get autocomplete:
//   state.co... → TypeScript suggests: state.counter, state.todos, state.user
export const useAppSelector = useSelector.withTypes<RootState>()
