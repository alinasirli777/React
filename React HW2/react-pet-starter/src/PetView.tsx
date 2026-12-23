import { useState } from 'react';
import { Pixel } from './Pixel.tsx';
import type { Action, Entry, Pet } from './pet.ts';
import './pet.css';

const actionLabels: Record<Action, string> = { feed: 'Кормить', play: 'Играть', sleep: 'Спать' };
const historyLabels: Record<Action, string> = { feed: 'Покормили', play: 'Поиграли', sleep: 'Уложили спать' };
const stats: [keyof Pet, string][] = [['fullness', 'Сытость'], ['energy', 'Энергия'], ['mood', 'Настроение']];

function Icon({ name }: { name: Action | 'reset' | 'close' | 'edit' | 'list' }) {
  const drawing = {
    feed: <>
      <path d="M12 7C2 1-1 15 8 21q2 1 4-1 2 2 4 1C25 15 22 1 12 7Z" fill="#ff9374" />
      <path d="M12 7q-1-4-5-5m5 4q1-5 6-4-1 5-6 4" fill="#95dc94" />
      <path d="M6 12q0-2 2-2" stroke="white"/>
    </>,
    play: <>
      <circle cx="12" cy="12" r="9.5" fill="#fecb58" />
      <path d="M3 10q10 1 11-7m-4 18q10-5 8-16M5 6q5 12 15 10" />
    </>,
    sleep: <>
      <path d="M11 2A10 10 0 1 0 22 14Q9 17 11 2Z" fill="#afbbfa"/>
      <path d="m18 4 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#ffcd6d" strokeWidth="1.2" />
    </>,
    reset: <path d="M4 3v6h6M4 9a9 9 0 1 1 0 7" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    edit: <path d="m3 21 1-6L16 3q1-1 2 0l3 3q1 1 0 2L9 20Zm11-16 5 5" />,
    list: <>
      <path d="M5 3h15v18H5Z" fill="#fffef9" />
      <path d="M2 7h5M2 12h5M2 17h5M10 8h6m-6 4h6m-6 4h3"/>
    </>,
  };
  return <svg className="live-pet-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawing[name]}</svg>;
}

type Props = {
  name: string;
  pet: Pet;
  entries: Entry[];
  onName: (value: string) => void;
  onAction: (action: Action) => void;
  onRemove: (id: number) => void;
  onReset: () => void;
};

export function PetView({ name, pet, entries, onName, onAction, onRemove, onReset }: Props) {
  // Поза зависит от последнего клика. Удаление записи не отменяет действие.
  const [pose, setPose] = useState<{ action: Action; turn: number } | null>(null);
  const displayName = name.trim() || 'Питомец';
  return <div className="live-pet">
    <div className="live-pet-portrait" data-pose={pose?.action}>
      <Pixel key={pose?.turn} action={pose?.action} />
      <strong className={displayName.length > 12 ? 'live-pet-long' : undefined}>
        {displayName}
      </strong>
    </div>
    <section className="live-pet-main" aria-label="Питомец">
      <label>Имя питомца
        <span><input value={name} onChange={event => onName(event.target.value)} maxLength={18} placeholder="Например, Пиксель" />
          <Icon name="edit" />
        </span>
      </label>
      <div className="live-pet-screen" aria-live="polite">
        {stats.map(([key, label]) => <div className="live-pet-meter" key={key} data-stat={key}>
          <span>{label}</span><meter aria-label={label} min={0} max={100} value={pet[key]} /><b>{pet[key]}</b>
        </div>)}
      </div>
      <div className="live-pet-actions">
        {(Object.keys(actionLabels) as Action[]).map(action =>
          <button key={action} type="button" onClick={() => {
            setPose(previous => ({ action, turn: (previous?.turn ?? 0) + 1 }));
            onAction(action);
          }}>
            <Icon name={action} />{actionLabels[action]}
          </button>)}
      </div>
    </section>
    <section className="live-pet-history" aria-label="Журнал действий">
      <h3>Журнал действий <span>{entries.length}</span></h3>
      {entries.length === 0 ? <div className="live-pet-empty">
        <Icon name="list"/>
        <p>Здесь появятся записи о&nbsp;кормлении, игре и&nbsp;сне.</p>
      </div> : <ol>
        {[...entries].reverse().map(entry => <li key={entry.id}>
          <Icon name={entry.action} />
          <span>{historyLabels[entry.action]}</span>
          <button type="button" onClick={() => onRemove(entry.id)} aria-label={'Удалить запись: ' + historyLabels[entry.action]}><Icon name="close"/></button>
        </li>)}
      </ol>}
      <button className="live-pet-reset" type="button" onClick={() => {
        setPose(null);
        onReset();
      }}><Icon name="reset" />Новая игра</button>
    </section>
  </div>;
}
