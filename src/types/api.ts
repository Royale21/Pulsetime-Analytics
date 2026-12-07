export interface ApiErrorBody {
  message: string;
  code?: string;
}

export type QueryParams = Record<string, string | number | boolean | undefined>;
