import { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import fetchMovies from "../../services/movieService";
import type { Movie } from "../../types/movie";
import { Toaster, toast } from "react-hot-toast";
import MovieGrid from "../MovieGrid/MovieGrid";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import css from "./App.module.css";
import Loader from "../Loader/Loader";
import MovieModal from "../MovieModal/MovieModal";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [modal, setModal] = useState<Movie | null>(null);
  const handleSubmit = async (query: string) => {
    try {
      setMovies([]);
      setLoading(true);
      setError(false);
      const fetchedMovies = await fetchMovies(query);

      if (fetchedMovies.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }
      setMovies(fetchedMovies);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (movie: Movie) => {
    setModal(movie);
  };
  const closeModal = () => {
    setModal(null);
  };
  return (
    <>
      <div className={css.app}>
        <SearchBar onSubmit={handleSubmit} />

        {!loading && !error && movies.length > 0 && (
          <MovieGrid movies={movies} onSelect={handleSelect} />
        )}
        <Toaster position="top-center" />
        {loading && <Loader />}
        {error && <ErrorMessage />}
        {modal && <MovieModal movie={modal} onClose={closeModal} />}
      </div>
    </>
  );
}

export default App;
