import { useState } from 'react';
import { api, setCreds } from '../api.js';

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'register') {
        await api.register(username.trim(), password);
      }
      // verify credentials work via a lightweight authenticated call
      setCreds(username.trim(), password);
      await api.getUser();
      onAuth(username.trim(), password);
    } catch (err) {
      setError(
        mode === 'register'
          ? 'Could not create account. Username may already exist.'
          : 'Invalid username or password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-book">
        <div className="auth-cover">
          <div className="auth-title">
            <span className="brand-icon big">✎</span>
            <h1>My Journal</h1>
            <p>Your thoughts, preserved.</p>
          </div>
        </div>
        <div className="auth-pages">
          <form className="auth-form" onSubmit={submit}>
            <h2>{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>

            <label>
              Username
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            </label>

            {error && <div className="form-error">{error}</div>}

            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? '…' : mode === 'login' ? 'Sign in' : 'Register'}
            </button>

            <button
              type="button"
              className="link-btn"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
            >
              {mode === 'login' ? 'Need an account? Register' : 'Have an account? Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
