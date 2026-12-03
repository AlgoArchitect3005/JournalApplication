import { useEffect, useState } from 'react';
import { api, getCreds, setCreds, clearCreds } from './api.js';
import Auth from './components/Auth.jsx';
import Journal from './components/Journal.jsx';
import Weather from './components/Weather.jsx';
import Profile from './components/Profile.jsx';

export default function App() {
  const [authed, setAuthed] = useState(!!getCreds());
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('journal');

  useEffect(() => {
    if (!authed) return;
    api.getUser().then(setUser).catch(() => {});
  }, [authed]);

  const handleAuth = (username, password) => {
    setCreds(username, password);
    setAuthed(true);
  };

  const handleLogout = () => {
    clearCreds();
    setAuthed(false);
    setUser(null);
    setTab('journal');
  };

  if (!authed) return <Auth onAuth={handleAuth} />;

  return (
    <div className="desk">
      <header className="desk-header">
        <div className="brand">
          <span className="brand-icon">✎</span>
          <h1>My Journal</h1>
        </div>
        <nav className="tabs">
          <button className={tab === 'journal' ? 'active' : ''} onClick={() => setTab('journal')}>
            Journal
          </button>
          <button className={tab === 'weather' ? 'active' : ''} onClick={() => setTab('weather')}>
            Weather
          </button>
          <button className={tab === 'profile' ? 'active' : ''} onClick={() => setTab('profile')}>
            Profile
          </button>
        </nav>
        <div className="user-chip">
          <span>{user?.username || '…'}</span>
          <button className="btn-ghost" onClick={handleLogout}>Sign out</button>
        </div>
      </header>

      <main className="desk-main">
        {tab === 'journal' && <Journal />}
        {tab === 'weather' && <Weather />}
        {tab === 'profile' && <Profile user={user} onUserChange={setUser} onLogout={handleLogout} />}
      </main>
    </div>
  );
}
