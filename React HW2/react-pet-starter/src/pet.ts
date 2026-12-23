export type Pet = { fullness: number; energy: number; mood: number };
export type Action = 'feed' | 'play' | 'sleep';
export type Entry = { id: number; action: Action };

export const initialPet: Pet = { fullness: 50, energy: 50, mood: 50 };

function clamp(value: number) {
  return Math.max(0, Math.min(100, value));
}

export function applyAction(pet: Pet, action: Action): Pet {
  if (action === 'feed') {
    const newPet = {...pet, fullness: clamp(pet.fullness + 20)};
    return newPet;
  }
  if (action === 'play') {
    const newPet = {...pet, fullness: clamp(pet.fullness - 5), energy: clamp(pet.energy - 10), mood: clamp(pet.mood + 15)};
    return newPet;
  }
  if (action === 'sleep') {
    const newPet = {...pet, fullness: clamp(pet.fullness - 10), energy: clamp(pet.energy + 25)};
    return newPet;
  }
  return pet;
}

export function removeEntry(entries: Entry[], id: number): Entry[] {
  return entries.filter(entry => entry.id !== id);
}
