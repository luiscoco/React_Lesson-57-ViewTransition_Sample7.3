// ReorderListDemo.jsx
import { ViewTransition, startTransition, useState } from 'react';

const initialItems = [
  { id: 1, label: 'One' },
  { id: 2, label: 'Two' },
  { id: 3, label: 'Three' },
  { id: 4, label: 'Four' },
];

export default function ReorderListDemo() {
  const [items, setItems] = useState(initialItems);

  function shuffle() {
    startTransition(() => {
      setItems(prev => [...prev].sort(() => Math.random() - 0.5));
    });
  }

  return (
    <div className="reorder-demo">
      <button onClick={shuffle}>Shuffle list</button>
      <div className="list">
        {items.map(item => (
          <ViewTransition key={item.id} default="vt-fade">
            <div className="list-item">
              {item.label}
            </div>
          </ViewTransition>
        ))}
      </div>
    </div>
  );
}
