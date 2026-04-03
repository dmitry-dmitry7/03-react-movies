import { useState } from 'react';
import css from './App.module.css';
import toast, { Toaster } from 'react-hot-toast';

import SearchBar from '../SearchBar/SearchBar';
import { fetchMovies } from '../../services/movieService';
import type { Movie } from '../../types/movie';
import MovieGrid from '../MovieGrid/MovieGrid';

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSearch = async (moviename: string) => {
    try {
      setMovies([]);
      setIsLoading(true);
      setIsError(false);
      const newMovies = await fetchMovies(moviename);
      setMovies(newMovies);

      if (newMovies.length === 0) {
        toast.error('No movies found for your request.');
      }

      console.log(moviename);
      console.log(newMovies);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const movieSelect = () => {};

  return (
    <div className={css.App}>
      <SearchBar onSubmit={handleSearch} />

      {movies.length > 0 && <MovieGrid items={movies} onSelect={movieSelect} />}
      <Toaster />
    </div>
  );
}
