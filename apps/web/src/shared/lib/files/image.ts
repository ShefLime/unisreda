const loadImage = (source: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });

export const readImage = async (file: File): Promise<string> => {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024)
    throw new Error('Invalid image');
  const source = URL.createObjectURL(file);
  try {
    const image = await loadImage(source);
    const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Image processing unavailable');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(source);
  }
};

export const cropImage = async (source: string, x: number, y: number, zoom: number) => {
  const image = await loadImage(source);
  const width = Math.min(image.width, image.height * (8 / 3)) / zoom;
  const height = width * (3 / 8);
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 360;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Image processing unavailable');
  context.drawImage(
    image,
    ((image.width - width) * x) / 100,
    ((image.height - height) * y) / 100,
    width,
    height,
    0,
    0,
    960,
    360,
  );
  return canvas.toDataURL('image/jpeg', 0.82);
};
