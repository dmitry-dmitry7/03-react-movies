import axios from 'axios';
import type { Movie } from '../types/movie';

const myKey = import.meta.env.VITE_TMDB_TOKEN;

interface ArticlesHttpResponse {
  results: Movie[];
}

export const fetchMovies = async (moviename: string): Promise<Movie[]> => {
  const config = {
    params: {
      query: moviename,
      include_adult: false,
      language: 'en - US',
    },
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  };

  const response = await axios.get<ArticlesHttpResponse>(
    `https://api.themoviedb.org/3/search/movie`,
    config
  );

  return response.data.results;
};
