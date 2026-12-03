import { useState } from 'react';
import { api } from '../api.js';

export default function Profile({ user, onUserChange, onLogout }) {
  const [username, setUsername] = useState(user?.username || '');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const save = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await api.updateUser({ username: username.trim(), password });
      setPassword('');
      setMessage('Profile updated. Sign in again with your new credentials.');
      onUserChange({ ...user, username: username.trim() });
    } catch {
      setError('Could not update profile.');
    }
  };

  const removeAccount = async () => {
    if (!window.confirm('Delete your account and all journal entries? This cannot be undone.')) return;
    try {
      await api.deleteUser();
      onLogout();
    } catch {
      setError('Could not delete account.');
    }
  };

  return (
    <section className="profile-view">
      <div className="profile-card">
        <h2>Profile</h2>
        <form onSubmit={save}>
          <label>
            Username
            <input value={username} onChange={(e) => setUsername(e.target.value)} required />
          </label>
          <label>
            New password (leave blank to keep current)
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </label>
          {message && <div className="form-ok">{message}</div>}
          {error && <div className="form-error">{error}</div>}
          <button className="btn-primary" type="submit">Save changes</button>
        </form>

        <hr className="divider" />
        <button className="btn-danger" onClick={removeAccount}>Delete account</button>
      </div>
    </section>
  );
}
