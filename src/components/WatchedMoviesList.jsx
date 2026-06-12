import React from 'react'
import WatchedMovieItem from './WatchedMovieItem'

export default function WatchedMoviesList({ watched, handleDeleteWatched }) {
  return (
    <div>
      {watched.length === 0 ? (
        <p className='loader' style={{ textAlign: "center" }}>No movies watched yet.</p>
      ) : ( 
       <ul className="list">
              {watched.map((movie) => (
                     <WatchedMovieItem movie={movie} key={movie.imdbID} handleDeleteWatched={handleDeleteWatched}/>

              ))}
            </ul>
      )}
    </div>
  )
}
