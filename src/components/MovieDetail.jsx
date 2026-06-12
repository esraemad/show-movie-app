import React, { useEffect, useState } from "react";
import StarRating from "./StarRating";
import Loading from "./Loading";

function MovieDetail({
  selectedId,
  handleCloseMovie,
  OnhandleAddWatched,
  watched,
}) {
  const [movieDetails, setMovieDetails] = useState({});
  const [isloading, setIsLoading] = useState(false);
  const [userRating, setUserRating] = useState("");
  const isWatched = watched.map((movie) => movie.imdbID).includes(selectedId);

  const {
    Title: title,
    Poster: poster,
    Runtime: runtime,
    Plot: plot,
    Released: released,
    imdbRating,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movieDetails;

  function handleAddWatched() {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
      userRating,
    };
    OnhandleAddWatched(newWatchedMovie);
  }

  useEffect(() => {
    async function fetchMovieDetails() {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=7035c60c&i=${selectedId}`,
        );
        const data = await response.json();
        setMovieDetails(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMovieDetails();
  }, [selectedId]);

  useEffect(() => {
    if (!title) return;
    document.title = `Movie | ${title}`;

    return () => {
      document.title = "UsePopcorn";
    };
  }, [title]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === "Escape") {
        handleCloseMovie();
        console.log("Escape key pressed, closing movie details.");
      }
    }
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleCloseMovie]);

  return (
    <>
      <button className="btn-back" onClick={handleCloseMovie}>
        ×
      </button>

      <div className="details">
        {isloading ? (
          <Loading />
        ) : (
          <>
            <header>
              <img src={poster} alt={`Poster of ${title}`} />
              <div className="details-overview">
                <h2>{title}</h2>
                <p>
                  {released} • {runtime}
                </p>
                <p>{genre}</p>
                <p>
                  <span>⭐</span> {imdbRating} IMDb rating
                </p>
              </div>
            </header>
            <section>
              <div className="rating">
                {!isWatched ? (
                  <>
                    <StarRating
                      maxRating={10}
                      onSetUserRating={setUserRating}
                    />
                    <button className="btn-add" onClick={handleAddWatched}>
                      + Add to list
                    </button>
                  </>
                ) : (
                  <p>
                    You rated this movie{" "}
                    {
                      watched.find((movie) => movie.imdbID === selectedId)
                        .userRating
                    }
                  </p>
                )}
              </div>
              <p>
                <em>{plot}</em>
              </p>
              <p>Starring {actors}</p>
              <p>Directed by {director}</p>
            </section>
          </>
        )}
      </div>
    </>
  );
}

export default MovieDetail;
