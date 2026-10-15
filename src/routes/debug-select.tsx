import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';

export const Route = createFileRoute('/debug-select')({ component: DebugSelect });

function DebugSelect() {
  const [v, setV] = useState('a');
  return (
    <div>
      <select id="ctrl" value={v} onChange={e => { console.log('CTRL change', e.target.value); setV(e.target.value); }}>
        <option value="a">a</option><option value="b">b</option><option value="c">c</option>
      </select>
      <select id="unctrl" defaultValue="a" onChange={e => console.log('UNCTRL change', e.target.value)}>
        <option value="a">a</option><option value="b">b</option><option value="c">c</option>
      </select>
      <input id="txt" value={v} onChange={e => console.log('TXT change', e.target.value)} />
      <p id="state">{v}</p>
    </div>
  );
}
