export const meetingLink = (value: string): string => {
  try {
    const url = new URL(value.trim());
    // Component documentation is not a meeting destination.
    if (url.hostname === 'mantine.dev' || url.hostname.endsWith('.mantine.dev')) return '';
    if (url.protocol !== 'https:' || url.username || url.password) return '';
    return url.href;
  } catch {
    return '';
  }
};
