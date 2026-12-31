import { Card } from '../../components/ui';
import { proteinReference, type Profile } from '../profile/profile';

export function Dashboard({ profile: p }: { profile: Profile }) {
  const ref = proteinReference(p);
  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-sm text-ash">Daily protein reference</h2>
        <p className="text-5xl font-black text-lime">{ref ? `~${ref} g` : '—'}</p>
        <p className="mt-2 text-sm text-ash">{ref
          ? 'General adult figure (0.83 g per kg), not a personal prescription. Ask a doctor if you have a medical condition. Meal tracking arrives in Phase 4.'
          : 'Add your age and weight. No figure is shown under 18; ask a doctor or dietitian.'}</p>
      </Card>
      <Card>
        <h2 className="font-bold">Your setup</h2>
        <p className="mt-1 text-ash">{p.diet} · {p.experience} · {p.activity} activity</p>
        <p className="text-ash">Food: {p.foods || 'not set'}</p>
        <p className="text-ash">Extra budget: ₹{p.budget || 0}</p>
        <p className="text-ash">Equipment: {p.equipment.join(', ') || 'none'}</p>
        <a href="#profile" className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-lime px-5 font-bold text-black">Edit profile</a>
      </Card>
    </div>
  );
}
