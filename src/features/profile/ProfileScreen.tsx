import { useState } from 'react';
import { Card } from '../../components/ui';
import { saveProfile } from '../../db/db';
import { EQUIPMENT, check, type Profile } from './profile';

type TextKey = Exclude<keyof Profile, 'equipment'>;
const FIELDS: [TextKey, string, string[]?][] = [
  ['age', 'Age (years)'], ['weight', 'Body weight (kg)'],
  ['activity', 'Activity level', ['Low', 'Moderate', 'High']],
  ['experience', 'Training experience', ['Beginner', 'Intermediate', 'Advanced']],
  ['diet', 'Diet', ['Vegetarian', 'Eggetarian', 'Non-vegetarian', 'Vegan']],
  ['allergies', 'Food allergies'], ['foods', 'Available foods'], ['budget', 'Monthly food budget (₹, extra)']
];
const input = 'mt-1 w-full rounded-xl bg-black p-3 text-white outline-none focus:ring-2 focus:ring-lime';

export function ProfileScreen({ initial, onSaved }: { initial: Profile; onSaved: (p: Profile) => void }) {
  const [p, setP] = useState(initial);
  const [error, setError] = useState('');
  const save = async () => {
    const problem = check(p);
    if (problem) return setError(problem);
    try { await saveProfile(p); onSaved(p); location.hash = 'home'; }
    catch { setError('Could not save on this phone. Check free storage and try again.'); }
  };
  return (
    <Card>
      <h2 className="text-lg font-bold">Your profile</h2>
      <p className="text-sm text-ash">Stored only on this phone.</p>
      {FIELDS.map(([key, label, options]) => (
        <label key={key} className="mt-4 block text-sm text-ash">{label}
          {options ? (
            <select className={input} value={p[key]} onChange={e => setP({ ...p, [key]: e.target.value })}>
              {options.map(o => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input className={input} value={p[key]} inputMode={['age', 'weight', 'budget'].includes(key) ? 'decimal' : 'text'}
              onChange={e => setP({ ...p, [key]: e.target.value })} />
          )}
        </label>
      ))}
      <fieldset className="mt-4"><legend className="text-sm text-ash">Equipment you have</legend>
        {EQUIPMENT.map(item => (
          <label key={item} className="flex min-h-12 items-center gap-3">
            <input type="checkbox" className="h-5 w-5 accent-lime" checked={p.equipment.includes(item)}
              onChange={e => setP({ ...p, equipment: e.target.checked ? [...p.equipment, item] : p.equipment.filter(x => x !== item) })} />
            {item}
          </label>
        ))}
      </fieldset>
      {error && <p role="alert" className="mt-3 text-red-400">{error}</p>}
      <button onClick={save} className="mt-4 min-h-12 w-full rounded-xl bg-lime font-bold text-black">Save profile</button>
    </Card>
  );
}
