import { useCallback, useState } from 'react';
import { defaultProfile, type Profile } from '@/data/cars';

const KEY = 'neon-apex-profile-v1';
function read(): Profile {
  try { const value = localStorage.getItem(KEY); return value ? { ...defaultProfile, ...JSON.parse(value), settings: { ...defaultProfile.settings, ...JSON.parse(value).settings } } : defaultProfile; } catch { return defaultProfile; }
}
export function useGamePersistence() {
  const [profile, setProfile] = useState<Profile>(read);
  const update = useCallback((patch: Partial<Profile>) => {
    setProfile((old) => { const next = { ...old, ...patch }; localStorage.setItem(KEY, JSON.stringify(next)); return next; });
  }, []);
  const updateSettings = useCallback((patch: Partial<Profile['settings']>) => {
    setProfile((old) => { const next = { ...old, settings: { ...old.settings, ...patch } }; localStorage.setItem(KEY, JSON.stringify(next)); return next; });
  }, []);
  return { profile, update, updateSettings };
}