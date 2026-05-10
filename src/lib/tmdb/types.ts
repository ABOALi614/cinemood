export type TmdbMovieListResult = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  popularity: number;
};

export type TmdbDiscoverResponse = {
  page: number;
  results: TmdbMovieListResult[];
};

export type TmdbMovieDetail = TmdbMovieListResult & {
  runtime: number | null;
  genres: { id: number; name: string }[];
  tagline?: string;
};

export type TmdbVideosResponse = {
  results: { key: string; site: string; type: string; official: boolean }[];
};

export type TmdbWatchProviders = {
  results?: {
    US?: {
      flatrate?: { provider_name: string; logo_path: string }[];
      rent?: { provider_name: string; logo_path: string }[];
      buy?: { provider_name: string; logo_path: string }[];
    };
  };
};
