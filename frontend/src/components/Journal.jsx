import { useEffect, useState } from 'react';
import { api, getIdString } from '../api.js';

const today = () => new Date().toISOString().slice(0, 10);

export default function Journal() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | {} new | entry
  const [query, setQuery] = useState('');

  const load = () => {
    setLoading(true);
    api
      .getEntries()
      .then((data) => setEntries(Array.isArray(data) ? data : []))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    await api.deleteEntry(getIdString(id));
    load();
  };

  const filtered = entries.filter(
    (e) =>
      !query ||
      e.title?.toLowerCase().includes(query.toLowerCase()) ||
      e.content?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="journal-view">
      <div className="journal-toolbar">
        <input
          className="search-paper"
          type="search"
          placeholder="Search entries…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn-primary" onClick={() => setEditing({ title: '', content: '', date: today() })}>
          + New entry
        </button>
      </div>

      {loading ? (
        <p className="muted">Loading your journal…</p>
      ) : filtered.length === 0 ? (
        <div className="empty-page">
          <p className="handwritten">No entries yet.</p>
          <p className="muted">Write your first memory on a fresh page.</p>
        </div>
      ) : (
        <div className="entry-grid">
          {filtered.map((e) => (
            <article key={getIdString(e.id)} className="paper-card" onClick={() => setEditing(e)}>
              <div className="paper-card-head">
                <h3>{e.title || 'Untitled'}</h3>
                <span className="paper-date">{e.date || ''}</span>
              </div>
              <p className="paper-preview">{e.content}</p>
              <div className="paper-actions" onClick={(ev) => ev.stopPropagation()}>
                <button className="btn-small" onClick={() => setEditing(e)}>Edit</button>
                <button className="btn-small danger" onClick={() => remove(getIdString(e.id))}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing && (
        <EntryEditor
          entry={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}
    </section>
  );
}

function EntryEditor({ entry, onClose, onSaved }) {
  const isNew = !getIdString(entry.id);
  const [title, setTitle] = useState(entry.title || '');
  const [content, setContent] = useState(entry.content || '');
  const [date, setDate] = useState(entry.date || today());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      const payload = { title, content, date };
      if (isNew) await api.createEntry(payload);
      else await api.updateEntry(getIdString(entry.id), payload);
      onSaved();
    } catch (err) {
      setError('Could not save entry.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-page" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{isNew ? 'New page' : 'Edit entry'}</h2>
          <button className="btn-ghost" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <input
            className="title-input"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <textarea
            className="content-input"
            placeholder="Dear diary…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={14}
          />
          {error && <div className="form-error">{error}</div>}
        </div>
        <div className="modal-foot">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={save} disabled={saving}>
            {saving ? 'Saving…' : 'Save entry'}
          </button>
        </div>
      </div>
    </div>
  );
}
