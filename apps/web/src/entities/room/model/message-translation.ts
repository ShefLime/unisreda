import translations from '../data/translations.json';
export const messageParts = (raw: string, fallback: string) => {
  const split = raw.indexOf(':');
  return split > 0 && split < 80
    ? { name: raw.slice(0, split).trim(), body: raw.slice(split + 1).trimStart() }
    : { name: fallback, body: raw };
};
export const messageTranslation = (message: string) => {
  const lookup = Object.entries(translations).find(
    ([key, value]) => key === message || Object.values(value).includes(message),
  )?.[1];
  return {
    source: lookup ? Object.entries(lookup).find(([, value]) => value === message)?.[0] : undefined,
    text: (language: string) =>
      lookup ? Object.entries(lookup).find(([key]) => key === language)?.[1] : undefined,
  };
};
