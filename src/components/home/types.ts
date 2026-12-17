export type StatusFilter = 'ALL' | 'LIVE' | 'FAV' | 'FT' | 'NS';
export type ViewDensity = 'comfortable' | 'compact';

export interface StatusCounts {
  all: number;
  live: number;
  fav: number;
  ft: number;
  ns: number;
}