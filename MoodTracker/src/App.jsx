 import { useState } from 'react';

const MOODS = ['😄', '😢', '😡', '😴', '😍'];

function MoodTracker() {
  const [moods, setMoods] = useState([]);

  function addMood(emoji) {
    const time = new Date().toLocaleTimeString();
    setMoods([...moods, { emoji, time }]);
  }

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '500px', margin: '40px auto', padding: '0 20px' }}>
      <h2>How are you feeling?</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {MOODS.map(emoji => (
          <button
            key={emoji}
            onClick={() => addMood(emoji)}
            style={{ fontSize: '28px', cursor: 'pointer', background: 'none', border: '1px solid #ddd', borderRadius: '8px', padding: '8px 12px' }}
          >
            {emoji}
          </button>
        ))}
      </div>

      <p style={{ color: '#555' }}>Total entries: {moods.length}</p>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {moods.map((entry, i) => (
          <li
            key={i}
            style={{ padding: '8px 12px', marginBottom: '6px', background: '#f9f9f9', borderRadius: '8px', fontSize: '15px' }}
          >
            {entry.emoji} — {entry.time}
          </li>
        ))}
      </ul>

      {moods.length > 0 && (
        <button
          onClick={() => setMoods([])}
          style={{ marginTop: '10px', padding: '8px 16px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #ddd', background: '#fff' }}
        >
          Clear all
        </button>
      )}
    </div>
  );
}

export default MoodTracker;
