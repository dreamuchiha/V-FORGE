import Dexie, { type Table } from 'dexie';
import { DEFAULTS, type Profile } from '../features/profile/profile';

const db = new Dexie('vforge') as Dexie & { profile: Table<Profile, string> };
db.version(1).stores({ profile: '' });

export const loadProfile = async (): Promise<Profile> => ({ ...DEFAULTS, ...(await db.profile.get('me')) });
export const saveProfile = (p: Profile) => db.profile.put(p, 'me');
