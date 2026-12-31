export const EQUIPMENT = ['Gym', 'Dumbbells', 'Pull-up bar', 'Resistance band'];

export interface Profile {
  age: string; weight: string; activity: string; experience: string; diet: string;
  allergies: string; foods: string; budget: string; equipment: string[];
}

export const DEFAULTS: Profile = {
  age: '', weight: '', activity: 'Moderate', experience: 'Beginner', diet: 'Vegetarian',
  allergies: '', foods: 'Rice, dal, sambar', budget: '0', equipment: ['Gym']
};

const within = (v: string, min: number, max: number) => v === '' || (Number(v) >= min && Number(v) <= max);

export function check(p: Profile): string | null {
  if (!within(p.age, 13, 100)) return 'Age must be between 13 and 100.';
  if (!within(p.weight, 30, 250)) return 'Weight must be between 30 and 250 kg.';
  if (!within(p.budget, 0, 100000)) return 'Budget must be between ₹0 and ₹100000.';
  return null;
}

/** General adult reference of 0.83 g/kg/day (ICMR-NIN 2020). Not shown under 18. */
export const proteinReference = (p: Profile): number | null =>
  Number(p.age) >= 18 && Number(p.weight) > 0 ? Math.round(Number(p.weight) * 0.83) : null;
