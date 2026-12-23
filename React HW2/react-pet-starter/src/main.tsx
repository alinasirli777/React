import { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { PetView } from './PetView.tsx';
import { applyAction, initialPet, removeEntry } from './pet.ts';
import type { Action, Entry } from './pet.ts';

function App() {
  const [name, setName] = useState('');
  const [pet, setPet] = useState(initialPet);
  const [entries, setEntries] = useState<Entry[]>([]);
  const nextIdRef = useRef(1);

  function handleAction(action: Action) {
    setPet(previous => applyAction(previous, action));
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    const newEntry: Entry = {id, action};
    setEntries(previous => [...previous, newEntry]);
  }

  function reset() {
    setPet(initialPet);
    setEntries([]);
    nextIdRef.current = 1;
  }

  return <PetView name={name} pet={pet} entries={entries} onName={setName}
    onAction={handleAction} onRemove={id => setEntries(previous => removeEntry(previous, id))}
    onReset={reset} />;
}

createRoot(document.getElementById('root')!).render(<App />);
