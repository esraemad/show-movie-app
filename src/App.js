import { useState } from "react";
import Navbar from "./components/Navbar";
import WatchedSummary from "./components/WatchedSummary";
import WatchedMoviesList from "./components/WatchedMoviesList";
import MoviesList from "./components/MoviesList";
import Box from "./components/ListBoxes";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import MovieDetail from "./components/MovieDetail";
import useMovies from "./components/Hooks/useMovies";
import useLocalStorageState from "./components/Hooks/useLocalStorageState";

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const { movies, isloaded, error } = useMovies(query, handleCloseMovie);

  function handleSelectMovie(id) {
    setSelectedId((selected) => (id === selected ? null : id));
  }

  function handleCloseMovie() {
    setSelectedId(null);
  }

  function OnhandleAddWatched(movie) {
    setWatched((watched) => [...watched, movie]);
    handleCloseMovie();
  }

  function handleDeleteWatched(id) {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id));
  }

  const [watched, setWatched] = useLocalStorageState([], "watched");

  return (
    <>
      <Navbar movies={movies} query={query} setQuery={setQuery} />
      <main className="main">
        <Box movies={movies}>
          {isloaded && <Loading />}
          {!isloaded && !error && (
            <MoviesList movies={movies} handleSelectMovie={handleSelectMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
          {selectedId ? (
            <MovieDetail
              selectedId={selectedId}
              handleCloseMovie={handleCloseMovie}
              OnhandleAddWatched={OnhandleAddWatched}
              watched={watched}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedMoviesList
                watched={watched}
                handleDeleteWatched={handleDeleteWatched}
              />
            </>
          )}
        </Box>
      </main>
    </>
  );
}
