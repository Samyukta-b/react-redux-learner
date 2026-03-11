// ============================================================
// USER SLICE — Managing Authentication State
// ============================================================
//
// This slice manages WHO is currently logged in.
// It demonstrates:
//   - Nullable state (user can be null = nobody logged in)
//   - Simulating async login (in a real app, you'd call an API)
//   - How auth state flows through the whole app
// ============================================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { UserState, User } from '../../types'

const initialState: UserState = {
  currentUser: null, // null = nobody is logged in
  isLoggedIn: false,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // SIMULATE LOGIN
    // In a real app, you'd use createAsyncThunk to call an API
    // Here we just accept a User object and store it in state
    login: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload
      state.isLoggedIn = true
    },

    // LOGOUT: Clear the user from state
    logout: (state) => {
      state.currentUser = null
      state.isLoggedIn = false
    },

    // UPDATE USER PROFILE
    // Partial<User> means "an object with SOME of User's fields"
    // This lets you update just the name without needing to re-send everything
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        // Spread operator: copies all existing fields, then overwrites with new ones
        // e.g., { ...{ name: 'Sam', email: 'old@x.com' }, ...{ name: 'Samyukta' } }
        //     = { name: 'Samyukta', email: 'old@x.com' }
        state.currentUser = { ...state.currentUser, ...action.payload }
      }
    },
  },
})

export const { login, logout, updateUser } = userSlice.actions
export default userSlice.reducer
