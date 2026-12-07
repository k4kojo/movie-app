export const TMDB_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p/w500',
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

export const fetchPopularMovies = async ({ query }: { query: string }) => {
  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    // @ts-ignore
    throw new Error('Failed to fetch movies', response.statusText);
  }

  const data = await response.json();

  return data.results;
};
export type PopularTvShow = {
  id: number;
  name: string;
  poster_path: string | null;
  first_air_date: string;
  vote_average: number;
};

export const fetchPopularTvShows = async (): Promise<PopularTvShow[]> => {
  const endpoint: string = `${TMDB_CONFIG.BASE_URL}/tv/popular?language=en-US&page=1`;
  const response: Response = await fetch(endpoint, {
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch popular TV shows (${response.status})`);
  }

  const data: { results: PopularTvShow[] } = await response.json();
  return data.results;
};

export const fetchTopRatedMovies = async ({ page = 1 }: { page?: number }) => {
  const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/top_rated?language=en-US&page=${page}`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    // @ts-ignore
    throw new Error('Failed to fetch top rated movies', response.statusText);
  }

  const data = await response.json();

  return data.results;
};

export const fetchUpcomingMovies = async ({ page = 1 }: { page?: number }) => {
  const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/upcoming?language=en-US&page=${page}`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    // @ts-ignore
    throw new Error('Failed to fetch upcoming movies', response.statusText);
  }

  const data = await response.json();

  return data.results;
};

export const fetchMovieDetails = async (
  movieId: string,
): Promise<MovieDetails> => {
  try {
    const response = await fetch(
      `${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,
      {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
      },
    );

    if (!response.ok) throw new Error('Failed to fetch movie details');

    const data = await response.json();
    return { ...data, media_type: 'movie' };
  } catch (error) {
    console.log('Error fetching movie details:', error);
    throw error;
  }
};

export const fetchTvShowDetails = async (
  tvShowId: string,
): Promise<TvShowDetails> => {
  try {
    const response = await fetch(
      `${TMDB_CONFIG.BASE_URL}/tv/${tvShowId}?api_key=${TMDB_CONFIG.API_KEY}`,
      {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
      },
    );

    if (!response.ok) throw new Error('Failed to fetch TV show details');

    const data = await response.json();
    return { ...data, media_type: 'tv' };
  } catch (error) {
    console.log('Error fetching TV show details:', error);
    throw error;
  }
};
