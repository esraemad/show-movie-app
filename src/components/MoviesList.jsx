import MovieItem from "./MovieItem";

export default function MoviesList({ movies, handleSelectMovie }) {
  return (
    <div>
      {movies.length === 0 ? (
        <p className="loader" style={{ textAlign: "center" }}>
          Search for movies to display them here !
        </p>
      ) : (
        <ul className="list list-movies">
          {movies?.map((movie) => (
            <MovieItem
              movie={movie}
              key={movie.imdbID}
              handleSelectMovie={handleSelectMovie}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
