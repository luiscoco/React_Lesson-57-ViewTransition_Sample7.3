import React from 'react';
import ReorderListDemo from './ReorderListDemo.jsx';
import NoReorderAnimationDemo from './NoReorderAnimationDemo.jsx';

export default function App() {
  return (
    <div className="app">
      <h1>7.3 Animating reorder of items in a list</h1>

      <section>
        <h2>ReorderListDemo</h2>
        <ReorderListDemo />
      </section>

      <section>
        <h2>Counter‑example (no per‑item animation)</h2>
        <NoReorderAnimationDemo />
      </section>
    </div>
  );
}
