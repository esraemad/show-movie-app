import { useEffect, useState } from "react";

function useMovies(query, handleCloseMovie) {
  const [movies, setMovies] = useState([]);
  const [isloaded, setIsloaded] = useState(false);
  const [error, setError] = useState(null);

  const key = "3a7d12ef";

  useEffect(
    function () {
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsloaded(true);
          setError(null);
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${key}&s=${query}`,
            { signal: controller.signal },
          );
          if (!res.ok) {
            throw new Error("Something went wrong with fetching movies");
          }
          const data = await res.json();
          if (data.Response === "False") {
            throw new Error("Movie not found");
          }
          setMovies(data.Search || []);
          console.log(data);
          setError(null);
        } catch (error) {
          console.error(error.message);
          if (error.name !== "AbortError") {
            setError(error.message);
          }
        } finally {
          setIsloaded(false);
        }
      }
      if (query.length < 3) {
        setMovies([]);
        setError(null);
        return;
      }
      handleCloseMovie();
      fetchMovies();
      return () => {
        controller.abort();
      };
    },
    [query],
  );
  return { movies, isloaded, error, handleCloseMovie };
}

export default useMovies;
