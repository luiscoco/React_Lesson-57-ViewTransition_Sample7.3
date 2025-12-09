// NoReorderAnimationDemo.jsx
import { ViewTransition, startTransition, useState } from 'react';

export default function NoReorderAnimationDemo() {
  const [items, setItems] = useState([1, 2, 3, 4]);

  function shuffle() {
    startTransition(() => {
      setItems(prev => [...prev].sort(() => Math.random() - 0.5));
    });
  }

  return (
    <div className="reorder-demo">
      <button onClick={shuffle}>
        Shuffle list (no item animation)
      </button>
      <ViewTransition default="vt-fade">
        <div className="list">
          {items.map(id => (
            <div className="list-item" key={id}>
              Item {id}
            </div>
          ))}
        </div>
      </ViewTransition>
    </div>
  );
}
