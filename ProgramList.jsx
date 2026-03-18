import React from 'react';

const subjects = [
  { value: 'math', label: 'Math' },
  { value: 'beee', label: 'BEEE' },
  { value: 'e-physics', label: 'E-Physics' },
  { value: 'c-programming', label: 'C-Programming' },
  { value: 'english', label: 'English' },
  { value: 'e-chemistry', label: 'E-Chemistry' }
];

function ProgramList({ onSelectSubject, onBack }) {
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
        maxWidth: 420,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#222', marginBottom: 24, textAlign: 'center' }}>Subjects</h2>
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 18
        }}>
          {subjects.map(subj => (
            <li key={subj.value}>
              <button
                onClick={() => onSelectSubject(subj.value)}
                style={{
                  width: '100%',
                  padding: '18px 0',
                  background: '#93c572',
                  color: '#222',
                  border: 'none',
                  borderRadius: 8,
                  fontWeight: 'bold',
                  fontSize: '1.15rem',
                  cursor: 'pointer',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
                }}
              >
                {subj.label}
              </button>
            </li>
          ))}
        </ul>
        <button onClick={onBack} style={{ marginTop: 24, border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Back</button>
      </div>
    </div>
  );
}

export default ProgramList;
