// ============================================================
// USERCARD COMPONENT
// ============================================================
//
// This component demonstrates:
//   1. Conditional rendering based on authentication state
//   2. Dispatching complex actions with object payloads
//   3. How ONE piece of Redux state (user) affects OTHER components
//      (notice how the App's header also changes when you log in)
//   4. Type safety — TypeScript ensures user is a valid User object
// ============================================================

import { useAppSelector, useAppDispatch } from '../../hooks/redux'
import { login, logout } from '../../store/slices/userSlice'
import type { User } from '../../types'
import styles from './UserCard.module.scss'

// Example users to "log in as" (simulating an auth system)
const DEMO_USERS: User[] = [
  { id: 1, name: 'Samyukta B.', email: 'samyuktab22@gmail.com', role: 'admin' },
  { id: 2, name: 'Alex Dev',    email: 'alex@example.com',       role: 'viewer' },
]

function UserCard() {
  // Read auth state from Redux
  const isLoggedIn  = useAppSelector(state => state.user.isLoggedIn)
  const currentUser = useAppSelector(state => state.user.currentUser)
  const dispatch    = useAppDispatch()

  // Get the first letter of the user's name for the avatar
  const avatarLetter = currentUser?.name.charAt(0).toUpperCase() ?? '?'
  // The ?. is "optional chaining" — only access .name if currentUser is not null
  // ?? is "nullish coalescing" — use '?' if the left side is null/undefined

  return (
    <div className={styles.userCard}>
      <h2 className={styles.title}>User / Auth</h2>

      {/* CONDITIONAL RENDERING based on isLoggedIn */}
      {isLoggedIn && currentUser ? (
        // ---- LOGGED IN VIEW ----
        <div className={styles.profile}>
          <div className={styles.avatar}>{avatarLetter}</div>

          <div className={styles.info}>
            <p className={styles.name}>{currentUser.name}</p>
            <p className={styles.email}>{currentUser.email}</p>
            <span className={`${styles.roleBadge} ${styles[currentUser.role]}`}>
              {currentUser.role}
            </span>
          </div>

          <button
            onClick={() => dispatch(logout())} // Send logout action — clears user from store
            className={styles.logoutBtn}
          >
            Sign Out
          </button>
        </div>
      ) : (
        // ---- LOGGED OUT VIEW ----
        <div className={styles.loginSection}>
          <p className={styles.loginInfo}>
            Sign in as one of these demo users:
          </p>
          <div className={styles.userGrid}>
            {DEMO_USERS.map(user => (
              <button
                key={user.id}
                onClick={() => dispatch(login(user))} // Send login action with full user object
                className={styles.userOption}
              >
                <span className={styles.optionName}>{user.name}</span>
                <span className={styles.optionRole}>{user.role}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default UserCard
