export const readFile = async (
  file: File,
): Promise<{ name: string; data: string; text: string }> => {
  if (file.size > 1024 * 1024) throw new Error('File limit: 1 MB');
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('Cannot read file'));
    reader.onerror = () => reject(new Error('Cannot read file'));
    reader.readAsDataURL(file);
  });
  const text =
    file.type.startsWith('text/') || /\.(txt|md|csv)$/iu.test(file.name) ? await file.text() : '';
  return { name: file.name, data, text };
};
export const downloadFile = (data: string, name: string): void => {
  if (!data.startsWith('data:')) return;
  const anchor = document.createElement('a');
  anchor.href = data;
  anchor.download = name;
  anchor.click();
};
export { readImage, cropImage } from './image';
export { createCoverSample } from './cover-sample';
