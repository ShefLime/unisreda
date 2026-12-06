export const speak = (text: string, locale: 'ru' | 'en'): boolean => {
  if (!('speechSynthesis' in globalThis)) return false;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = locale === 'ru' ? 'ru-RU' : 'en-US';
  globalThis.speechSynthesis.cancel();
  globalThis.speechSynthesis.speak(utterance);
  return true;
};
