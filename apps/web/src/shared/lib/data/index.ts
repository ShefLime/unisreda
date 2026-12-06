export { configureDataSource, getDataSource, selectApi, setDataSource } from './source';
export { useDataSource } from './use-data-source';
/* Query adapters and entity APIs share this source contract. */
export type { IDataScope, TDataSource } from './types';

export { createMockCollection } from './collection';
export type { ICollection } from './collection';
export { isRecord, isText, isStrings, localText, readText, createId } from './validation';
export type { ILocalizedText } from './validation';
