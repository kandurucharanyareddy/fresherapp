import React from 'react';

const cProgrammingTopics = [
  'Structure of a C Program',
  'Data Types and Variables',
  'Constants and Keywords',
  'Operators in C',
  'Input and Output Functions (printf, scanf)',
  'Type Casting',
  'Conditional Statements (if, if-else, switch)',
  'Looping Statements (for, while, do-while)',
  'Nested Loops',
  'Break and Continue Statements',
  'Arrays (1D and 2D)',
  'Strings and String Functions',
  'Functions – Declaration and Definition',
  'Function Arguments (Call by Value)',
  'Recursion',
  'Storage Classes (auto, static, extern, register)',
  'Pointers – Basics',
  'Pointers and Arrays',
  'Pointer to Pointer',
  'Dynamic Memory Allocation (malloc, calloc, free)'
];

function CProgrammingTopics({ onBack, onSelectTopic }) {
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
        maxWidth: 500,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#222', marginBottom: 24, textAlign: 'center' }}>C-Programming Topics</h2>
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          maxHeight: 400,
          overflowY: 'auto'
        }}>
          {cProgrammingTopics.map(topic => (
            <li key={topic}>
              <button
                style={{
                  width: '100%',
                  padding: '12px 0',
                  background: '#93c572',
                  color: '#222',
                  borderRadius: 8,
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  textAlign: 'center',
                  marginBottom: 2,
                  border: 'none',
                  cursor: 'pointer'
                }}
                onClick={() => onSelectTopic(topic)}
              >
                {topic}
              </button>
            </li>
          ))}
        </ul>
        <button onClick={onBack} style={{ marginTop: 24, border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Back</button>
      </div>
    </div>
  );
}

export default CProgrammingTopics;
