# React 19.2.1 - ViewTransition reorder demo

Minimal Vite + React app that shows the two examples from section **7.3 Animating reorder of items in a list**:

- `ReorderListDemo` - each list item is wrapped in `ViewTransition`, so items animate when the list order changes.
- `NoReorderAnimationDemo` - a single `ViewTransition` wraps the whole list, so items do **not** animate individually.

> **Note**  
> `ViewTransition` and the `startTransition` behavior shown here depend on React's experimental / canary builds and browser support.

## Features

- `ReorderListDemo`: wraps every list item in `ViewTransition`, so shuffling the array animates each item's movement instead of snapping to a new position.

  ```jsx
  import { ViewTransition, startTransition, useState } from 'react';

  const initialItems = [{ id: 1, label: 'One' }, { id: 2, label: 'Two' }];

  export default function ReorderListDemo() {
    const [items, setItems] = useState(initialItems);

    function shuffle() {
      startTransition(() => {
        setItems(prev => [...prev].sort(() => Math.random() - 0.5));
      });
    }

    return (
      <div>
        <button onClick={shuffle}>Shuffle list</button>
        <div className="list">
          {items.map(item => (
            <ViewTransition key={item.id} default="vt-fade">
              <div className="list-item">{item.label}</div>
            </ViewTransition>
          ))}
        </div>
      </div>
    );
  }
  ```

- `NoReorderAnimationDemo`: only the parent list is inside `ViewTransition`, so reordering does not animate individual items—useful as a comparison point.

  ```jsx
  import { ViewTransition, startTransition, useState } from 'react';

  export default function NoReorderAnimationDemo() {
    const [items, setItems] = useState([1, 2, 3, 4]);

    function shuffle() {
      startTransition(() => {
        setItems(prev => [...prev].sort(() => Math.random() - 0.5));
      });
    }

    return (
      <div>
        <button onClick={shuffle}>Shuffle list (no item animation)</button>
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
  ```

## How to run

```bash
npm install
npm run dev
```

Then open the localhost URL Vite prints (typically `http://localhost:5173`) to interact with both demos. Use the shuffle buttons to see the difference between per-item and whole-list transitions.
