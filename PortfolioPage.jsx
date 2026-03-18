import React from 'react';

function PortfolioPage({ userEmail, completion = 0, onBack }) {
  // Use pistachio background and show dynamic tracker
  return (
    <div style={{
      minHeight: '100vh',
      minWidth: '100vw',
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#93c572', // pistachio
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 1000
    }}>
      <div style={{
        background: '#FFFDD0',
        padding: '32px 24px',
        borderRadius: 16,
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        width: '95%',
        maxWidth: 420,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#222', marginBottom: 16, textAlign: 'center' }}>Tracker</h2>
        <div style={{ width: '100%', marginBottom: 16 }}>
          <strong>Email:</strong> <span>{userEmail}</span>
        </div>
        <div style={{ width: '100%', marginBottom: 16 }}>
          <strong>College:</strong> <span>Anurag University</span>
        </div>
        <div style={{ width: '100%', marginBottom: 16 }}>
          <strong>Course:</strong> <span>B.Tech (Example)</span>
        </div>
        <div style={{ width: '100%', marginBottom: 24 }}>
          <strong>Completion Tracker:</strong>
          <div style={{
            width: '100%',
            background: '#eee',
            borderRadius: 8,
            height: 28,
            marginTop: 8,
            overflow: 'hidden',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={{
              width: `${completion}%`,
              background: '#93c572',
              height: '100%',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#222',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              transition: 'width 0.5s',
              boxShadow: completion === 100 ? '0 0 8px #93c572' : undefined
            }}>{completion}%</div>
          </div>
          <div style={{ marginTop: 8, color: '#222', fontSize: '0.95rem', textAlign: 'center' }}>
            {completion === 100 ? 'Congratulations! All topics completed.' : `You have completed ${completion}% of your learning journey.`}
          </div>
        </div>
        <button onClick={onBack} style={{ marginTop: 8, border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Back</button>
      </div>
    </div>
  );
}

export default PortfolioPage;
