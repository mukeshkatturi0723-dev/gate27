import React, { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';

export const InteractiveVisualizers: React.FC = () => {
  const [viz, setViz] = useState<'bfs' | 'python' | 'hash' | 'alphabeta'>('bfs');

  // 1. BFS vs DFS Stepper
  const [bfsStep, setBfsStep] = useState(0);
  const bfsFrames = [
    { q: ['S'], visited: ['S'], note: 'Start at S. Push S into Queue (BFS).' },
    { q: ['A', 'B'], visited: ['S', 'A', 'B'], note: 'Pop S → discover neighbours A and B (distance 1).' },
    { q: ['B', 'C'], visited: ['S', 'A', 'B', 'C'], note: 'Pop A → discover C (distance 2).' },
    { q: ['C', 'G'], visited: ['S', 'A', 'B', 'C', 'G'], note: 'Pop B → discover G! Shortest unweighted path S-B-G = 2 edges.' }
  ];

  // 2. Python Memory Box Stepper
  const [pyStep, setPyStep] = useState(0);
  const pyFrames = [
    { code: 'a = [[0]] * 3', boxes: 'a[0] → Box#1 [0]\na[1] → Box#1 [0]\na[2] → Box#1 [0]', note: 'All 3 slots point to the SAME inner list Box#1!' },
    { code: 'a[0].append(1)', boxes: 'a[0] → Box#1 [0, 1]\na[1] → Box#1 [0, 1]\na[2] → Box#1 [0, 1]', note: 'Mutating a[0] mutates Box#1, so ALL 3 change!' },
    { code: 'a[1] = [2]', boxes: 'a[0] → Box#1 [0, 1]\na[1] → Box#2 [2]\na[2] → Box#1 [0, 1]', note: 'Rebinding a[1] creates a new Box#2. sum(map(len,a)) = 2+1+2 = 5!' }
  ];

  // 3. Linear Probing Simulator
  const [hashTable, setHashTable] = useState<(number | null)[]>(Array(11).fill(null));
  const [hashInput, setHashInput] = useState('15');
  const [hashLog, setHashLog] = useState('Insert keys with h(k) = k mod 11 (or click Preset: 10, 22, 31, 4, 15)');

  const insertHashKey = (key: number) => {
    setHashTable(prev => {
      const next = [...prev];
      const start = ((key % 11) + 11) % 11;
      for (let i = 0; i < 11; i++) {
        const idx = (start + i) % 11;
        if (next[idx] === null) {
          next[idx] = key;
          setHashLog(`Key ${key}: h(${key})=${start} → probed ${i + 1} slot(s) → placed at index ${idx}`);
          return next;
        }
      }
      setHashLog('Table is full!');
      return prev;
    });
  };

  const runHashPreset = () => {
    const next = Array(11).fill(null) as (number | null)[];
    [10, 22, 31, 4, 15].forEach(k => {
      const s = k % 11;
      for (let i = 0; i < 11; i++) {
        const idx = (s + i) % 11;
        if (next[idx] === null) { next[idx] = k; break; }
      }
    });
    setHashTable(next);
    setHashLog('Inserted 10→10, 22→0, 31→9, 4→4, and 15 collided at 4 → placed at 5 (DA Mock 1 Q.50)!');
  };

  // 4. Alpha-Beta Stepper
  const [abStep, setAbStep] = useState(0);
  const abFrames = [
    { alpha: '-∞', min1: '3', min2: '?', min3: '?', pruned: 'None', note: 'First MIN node evaluates leaves (3, 12, 8) → returns 3. MAX root sets α = 3.' },
    { alpha: '3', min1: '3', min2: '≤ 2', min3: '?', pruned: '9, 7 (PRUNED!)', note: 'Second MIN sees first leaf 2 ≤ α(3)! Cutoff triggered → leaves 9 and 7 are PRUNED!' },
    { alpha: '4', min1: '3', min2: '≤ 2', min3: '4', pruned: '9, 7', note: 'Third MIN evaluates (6, 4, 8) → returns 4 > α(3). Final MAX root value = 4!' }
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h3>🧪 Interactive Concept Visualizers (Step-by-Step)</h3>
        <div className="row-gap" style={{ flexWrap: 'wrap' }}>
          <button type="button" className={`pill-btn ${viz === 'bfs' ? 'active' : ''}`} onClick={() => setViz('bfs')}>BFS Graph</button>
          <button type="button" className={`pill-btn ${viz === 'python' ? 'active' : ''}`} onClick={() => setViz('python')}>Python Memory</button>
          <button type="button" className={`pill-btn ${viz === 'hash' ? 'active' : ''}`} onClick={() => setViz('hash')}>Linear Probing</button>
          <button type="button" className={`pill-btn ${viz === 'alphabeta' ? 'active' : ''}`} onClick={() => setViz('alphabeta')}>Alpha-Beta</button>
        </div>
      </div>

      {viz === 'bfs' && (
        <div className="viz-box">
          <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <strong>Step {bfsStep + 1} / {bfsFrames.length}</strong>
            <div className="row-gap">
              <button type="button" className="btn btn-sm btn-primary" onClick={() => setBfsStep(s => Math.min(bfsFrames.length - 1, s + 1))}>Next Step <ChevronRight size={14} /></button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => setBfsStep(0)}><RotateCcw size={14} /></button>
            </div>
          </div>
          <div className="trick-box"><strong>Queue:</strong> [{bfsFrames[bfsStep].q.join(', ')}] &nbsp;|&nbsp; <strong>Visited:</strong> [{bfsFrames[bfsStep].visited.join(' → ')}]</div>
          <p className="small" style={{ margin: '8px 0 0' }}>{bfsFrames[bfsStep].note}</p>
        </div>
      )}

      {viz === 'python' && (
        <div className="viz-box">
          <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <code>{pyFrames[pyStep].code}</code>
            <div className="row-gap">
              <button type="button" className="btn btn-sm btn-primary" onClick={() => setPyStep(s => Math.min(pyFrames.length - 1, s + 1))}>Next Line <ChevronRight size={14} /></button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => setPyStep(0)}><RotateCcw size={14} /></button>
            </div>
          </div>
          <pre className="approach-panel" style={{ fontFamily: 'var(--mono)', fontSize: '0.84rem' }}>{pyFrames[pyStep].boxes}</pre>
          <p className="small" style={{ margin: '8px 0 0' }}>{pyFrames[pyStep].note}</p>
        </div>
      )}

      {viz === 'hash' && (
        <div className="viz-box">
          <div className="row-gap" style={{ flexWrap: 'wrap', marginBottom: 10 }}>
            <input type="number" className="diag-input" style={{ width: 80 }} value={hashInput} onChange={e => setHashInput(e.target.value)} />
            <button type="button" className="btn btn-sm btn-primary" onClick={() => { const n = parseInt(hashInput, 10); if (!isNaN(n)) insertHashKey(n); }}>Insert Key</button>
            <button type="button" className="btn btn-sm btn-secondary" onClick={runHashPreset}>Preset (10,22,31,4,15)</button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => { setHashTable(Array(11).fill(null)); setHashLog('Cleared.'); }}>Clear</button>
          </div>
          <div className="hash-slots">
            {hashTable.map((val, i) => (
              <div key={i} className={`hash-slot ${val !== null ? 'filled' : ''}`}>
                <span className="tiny muted">[{i}]</span>
                <strong>{val ?? '·'}</strong>
              </div>
            ))}
          </div>
          <p className="small" style={{ margin: '8px 0 0', color: 'var(--green)' }}>{hashLog}</p>
        </div>
      )}

      {viz === 'alphabeta' && (
        <div className="viz-box">
          <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <strong>Step {abStep + 1} / {abFrames.length}</strong>
            <div className="row-gap">
              <button type="button" className="btn btn-sm btn-primary" onClick={() => setAbStep(s => Math.min(abFrames.length - 1, s + 1))}>Next Step <ChevronRight size={14} /></button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => setAbStep(0)}><RotateCcw size={14} /></button>
            </div>
          </div>
          <div className="approach-panel">
            <strong>α = {abFrames[abStep].alpha}</strong> &nbsp;|&nbsp; MIN1: {abFrames[abStep].min1} &nbsp;|&nbsp; MIN2: {abFrames[abStep].min2} &nbsp;|&nbsp; MIN3: {abFrames[abStep].min3} &nbsp;|&nbsp; <span style={{ color: 'var(--red)' }}>Pruned: {abFrames[abStep].pruned}</span>
          </div>
          <p className="small" style={{ margin: '8px 0 0' }}>{abFrames[abStep].note}</p>
        </div>
      )}
    </div>
  );
};
