import React from "react";

export default function WatchedMovieItem({ movie, handleDeleteWatched }) {
  return (
      <li key={movie.imdbID}>
        <img src={movie.poster} alt={`${movie.title} poster`} />
        <h3>{movie.title}</h3>
        <div>
          <p>
            <span>⭐️</span>
            <span>{movie.imdbRating}</span>
          </p>
          <p>
            <span>🌟</span>
            <span>{movie.userRating}</span>
          </p>
          <p>
            <span>⏳</span>
            <span>{movie.runtime} min</span>
          </p>
             <button className="btn-delete" onClick={() => handleDeleteWatched(movie.imdbID)}>
          X
        </button>
        </div>
      </li>

  );
}
