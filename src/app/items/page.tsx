'use client';
import { useEffect, useState } from 'react';

interface Item { id: string; name: string; createdAt: string }

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/items');
      const data = await res.json();
      setItems(data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await fetch('/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) });
    setName('');
    load();
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Items</h1>
      <div className="flex gap-2 mb-4">
        <input className="border rounded px-3 py-2" placeholder="Item name" value={name} onChange={e => setName(e.target.value)} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={create} disabled={!name.trim()}>Add</button>
      </div>
      {loading ? <div>Loading…</div> : (
        <ul className="space-y-2">
          {items.map(item => (
            <li key={item.id} className="bg-white p-4 rounded shadow-sm flex justify-between">
              <span>{item.name}</span>
              <span className="text-gray-500 text-sm">{new Date(item.createdAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}