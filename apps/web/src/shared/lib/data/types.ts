export type TDataSource = 'mock' | 'api';

export interface IDataScope {
  domain: string;
  operation: string;
}

export interface IApiAdapters<TApi> {
  mock: TApi;
  api?: TApi;
}
