import { createContext, useContext, useReducer, useEffect } from 'react';
import { lsGet, lsSet, lsRemove, USER_KEY, TOKEN_KEY } from '../utils/localStorage';
import seedUsers from '../data/users.seed.json';
import { generateToken } from '../utils/formatters';

// ─── Initial state ─────────────────────────────────────────────────────────────
function loadInitialState() {
  const user = lsGet(USER_KEY);
  const token = lsGet(TOKEN_KEY);
  return { user: user ?? null, token: token ?? null };
}

// ─── Reducer ───────────────────────────────────────────────────────────────────
function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.payload.user, token: action.payload.token };
    case 'LOGOUT':
      return { user: null, token: null };
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    default:
      return state;
  }
}

// ─── Helpers ───────────────────────────────────────────────────────────────────
function getAllUsers() {
  const stored = lsGet('rizvi_users');
  if (stored) return stored;
  // First run: seed from JSON
  lsSet('rizvi_users', seedUsers);
  return seedUsers;
}

function saveUsers(users) {
  lsSet('rizvi_users', users);
}

// ─── Context ───────────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, null, loadInitialState);

  useEffect(() => {
    if (state.user) {
      lsSet(USER_KEY, state.user);
      lsSet(TOKEN_KEY, state.token);
    } else {
      lsRemove(USER_KEY);
      lsRemove(TOKEN_KEY);
    }
  }, [state.user, state.token]);

  /**
   * Attempt login. Returns { success, error }.
   */
  function login(email, password) {
    const users = getAllUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { success: false, error: 'Invalid email or password.' };
    const token = generateToken();
    const { password: _pw, ...safeUser } = found;
    dispatch({ type: 'LOGIN', payload: { user: safeUser, token } });
    return { success: true };
  }

  /**
   * Attempt signup. Returns { success, error }.
   */
  function signup(name, email, password) {
    const users = getAllUsers();
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'An account with that email already exists.' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      createdAt: new Date().toISOString().split('T')[0],
    };
    saveUsers([...users, newUser]);
    const token = generateToken();
    const { password: _pw, ...safeUser } = newUser;
    dispatch({ type: 'LOGIN', payload: { user: safeUser, token } });
    return { success: true };
  }

  function logout() {
    dispatch({ type: 'LOGOUT' });
  }

  return (
    <AuthContext.Provider value={{ user: state.user, token: state.token, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
