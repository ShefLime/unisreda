export const readStoredValue = <T>(key: string, decode: (value: unknown) => value is T) => {
  try {
    const raw = localStorage.getItem(key);
    const value: unknown = raw ? JSON.parse(raw) : undefined;
    return decode(value) ? value : undefined;
  } catch {
    return undefined;
  }
};
export const writeStoredValue = (key: string, value: unknown): boolean => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};
export const removeStoredValue = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch {
    /* A version check prevents restoring obsolete drafts if storage is unavailable. */
  }
};
