import React from 'react';

function LevelSelect({ topic, onSelectLevel, onBack }) {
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
      <div style={{
        background: '#FFFDD0',
        padding: '32px 24px',
        borderRadius: 16,
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        width: '95%',
        maxWidth: 400,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#222', marginBottom: 24, textAlign: 'center' }}>{topic}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: '100%' }}>
          <button onClick={() => onSelectLevel('Beginner')} style={btnStyle}>Beginner</button>
          <button onClick={() => onSelectLevel('Advance')} style={btnStyle}>Advance</button>
          <button onClick={() => onSelectLevel('Pro')} style={btnStyle}>Pro</button>
        </div>
        <button onClick={onBack} style={{ marginTop: 32, border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Back</button>
      </div>
    </div>
  );
}

const btnStyle = {
  width: '100%',
  padding: '16px 0',
  background: '#93c572',
  color: '#222',
  border: 'none',
  borderRadius: 8,
  fontWeight: 'bold',
  fontSize: '1.1rem',
  cursor: 'pointer',
  boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
};

export default LevelSelect;
