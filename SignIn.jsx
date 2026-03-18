import { useState } from 'react';

function SignIn({ onSignIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple email validation
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setError('');
    // Simulate sign in
    onSignIn(email);
  };

  return (
    <div style={{
      minHeight: '100vh',
      minWidth: '100vw',
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#93c572',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 1000
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#FFFDD0',
        padding: 32,
        borderRadius: 12,
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        minWidth: 320,
        width: '90%',
        maxWidth: 400,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        boxSizing: 'border-box'
      }}>
        <h2 style={{ marginBottom: 24, color: '#222', textAlign: 'center' }}>Sign In</h2>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 8, color: '#222' }}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc', fontSize: '1rem' }} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 8, color: '#222' }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc', fontSize: '1rem' }} />
        </div>
        {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
        <button type="submit" style={{ width: '100%', padding: 12, background: '#93c572', color: '#222', border: 'none', borderRadius: 4, fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', marginTop: 8 }}>Sign In</button>
      </form>
    </div>
  );
}

export default SignIn;
