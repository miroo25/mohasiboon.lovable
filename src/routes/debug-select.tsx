import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';

export const Route = createFileRoute('/debug-select')({ component: DebugSelect });

const OPTS = ['a', 'b', 'c'];

function Plain({ onChange }: { onChange: (v: string) => void }) {
  return <select id="d1" defaultValue="a" onChange={e => onChange('d1 ' + e.target.value)}>{OPTS.map(o => <option key={o} value={o}>{o}</option>)}</select>;
}
function InLabel({ onChange }: { onChange: (v: string) => void }) {
  return <label htmlFor="d2"><span>L</span><select id="d2" defaultValue="a" onChange={e => onChange('d2 ' + e.target.value)}>{OPTS.map(o => <option key={o} value={o}>{o}</option>)}</select></label>;
}
function Synced({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLSelectElement | null>(null);
  useEffect(() => { const el = ref.current; if (el && el.value !== value) el.value = value; }, [value]);
  return <label htmlFor="d3"><span>L</span><select ref={ref} id="d3" defaultValue={value} onChange={e => onChange('d3 ' + e.target.value)}>{OPTS.map(o => <option key={o} value={o}>{o}</option>)}</select></label>;
}
function ControlledInLabel({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <label htmlFor="d4"><span>L</span><select id="d4" value={value} onChange={e => onChange('d4 ' + e.target.value)}>{OPTS.map(o => <option key={o} value={o}>{o}</option>)}</select></label>;
}

function DebugSelect() {
  const [v, setV] = useState('a');
  const log = (m: string) => console.log('DBG', m);
  return (
    <div>
      <Plain onChange={log}/>
      <InLabel onChange={log}/>
      <Synced value={v} onChange={log}/>
      <ControlledInLabel value={v} onChange={log}/>
      <p id="state">{v}</p>
    </div>
  );
}
