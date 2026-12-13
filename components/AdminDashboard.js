'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';

const ADMIN_UID = process.env.NEXT_PUBLIC_FIREBASE_ADMIN_UID || '';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!user || !db || !ADMIN_UID || user.uid !== ADMIN_UID) {
      setMessages([]);
      return undefined;
    }
    const messagesQuery = query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'));
    return onSnapshot(
      messagesQuery,
      (snapshot) => setMessages(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))),
      () => setError('Could not load messages. Check Firestore security rules.')
    );
  }, [user]);

  async function handleLogin(event) {
    event.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword('');
      setShowPassword(false);
    } catch {
      // One message for every failure, so the form reveals nothing about accounts.
      setError('Sign-in failed. Check the email and password, or try again later.');
    }
  }

  async function handleLogout() {
    await signOut(auth);
    setMessages([]);
  }

  if (!isFirebaseConfigured) {
    return <section className="container" style={{ padding: '140px 24px 80px' }}><h1>Admin setup required</h1><p>Add the Firebase web app values to your local <code>.env.local</code> file.</p></section>;
  }
  if (loading) {
    return <section className="container" style={{ padding: '140px 24px 80px' }}>Loading admin session…</section>;
  }
  if (!user) {
    return (
      <section className="container" style={{ padding: '140px 24px 80px' }}>
        <div className="section-head"><h1>Admin Sign In</h1><p>Sign in with the Firebase Authentication admin account.</p></div>
        <form className="contact-form card" onSubmit={handleLogin} style={{ maxWidth: '460px' }}>
          <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="username" /></label>
          <div className="password-field">
            <label htmlFor="admin-password">Password</label>
            <div className="password-input">
              <input id="admin-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" autoCapitalize="none" spellCheck="false" />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                  {showPassword && <path d="M4 4l16 16" />}
                </svg>
              </button>
            </div>
          </div>
          <button className="btn btn-solid" type="submit">Sign In</button>
          {error && <p className="form-status form-status-error" role="alert">{error}</p>}
        </form>
      </section>
    );
  }
  if (!ADMIN_UID || user.uid !== ADMIN_UID) {
    return <section className="container" style={{ padding: '140px 24px 80px' }}><h1>Access denied</h1><p>This account is not configured as the portfolio administrator.</p><button className="btn btn-solid" type="button" onClick={handleLogout}>Sign out</button></section>;
  }

  return (
    <section className="container" style={{ padding: '140px 24px 80px' }}>
      <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <div><h1>Contact Messages</h1><p>{messages.length} message{messages.length === 1 ? '' : 's'} · Signed in as {user.email}</p></div>
        <button className="btn btn-outline" type="button" onClick={handleLogout}>Sign Out</button>
      </div>
      {error && <p className="form-status form-status-error" role="alert">{error}</p>}
      {messages.length === 0 ? <div className="card" style={{ padding: '28px' }}>No contact messages yet.</div> : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {messages.map((message) => (
            <article className="card" key={message.id} style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                <strong>{message.name}</strong>
                <time>{message.createdAt?.toDate ? message.createdAt.toDate().toLocaleString() : 'Just now'}</time>
              </div>
              <p><a href={`mailto:${message.email}`}>{message.email}</a></p>
              <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{message.message}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
