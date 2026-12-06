export const createCoverSample = (
  prompt: string,
  foreground: string,
  background: string,
): string => {
  const seed = [...prompt].reduce((sum, letter) => sum + (letter.codePointAt(0) ?? 0), 0);
  const drawings = [
    '<path d="M140 70h210v180H140zM420 45h220v180H420zM180 110h130m-130 35h90m-90 35h130M460 85h140m-140 35h100m-100 35h140"/><path d="m700 220 90-150 25 15-90 150-30 20z"/>',
    '<path opacity=".25" d="M120 50v220m120-220v220m120-220v220m120-220v220m120-220v220m120-220v220M100 80h700m-700 80h700m-700 80h700"/><path d="M100 240h720M400 280V40M140 220Q400-120 680 220T840 100"/>',
    '<circle cx="440" cy="160" r="112"/><ellipse cx="440" cy="160" rx="48" ry="112"/><path d="M328 160h224m-208-56h192m-192 112h192m-330-98h84m-84 34h60m410 26h86m-86 34h60"/>',
  ];
  const drawing = drawings[seed % drawings.length] ?? drawings[0];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="360" viewBox="0 0 960 360"><rect width="960" height="360" fill="${background}"/><g transform="translate(0 20)" fill="none" stroke="${foreground}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
