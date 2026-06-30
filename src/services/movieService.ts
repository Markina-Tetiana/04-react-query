import axios from "axios";
import type { Movie } from "../types/movie";

interface FetchMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}
export interface FetchMoviesResult {
  movies: Movie[];
  totalPages: number;
}
const BaseURL = "https://api.themoviedb.org/3";

const fetchMovies = async (
  query: string,
  page: number,
): Promise<FetchMoviesResult> => {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  const response = await axios.get<FetchMoviesResponse>(
    `${BaseURL}/search/movie`,
    {
      params: {
        query,
        include_adult: false,
        language: "en-US",
        page,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return {
    movies: response.data.results,
    totalPages: response.data.total_pages,
  };
};

export default fetchMovies;
