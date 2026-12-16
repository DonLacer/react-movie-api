import React, { useState } from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie, skeleton }) => {
  const [imageError, setImageError] = useState(false);

  if (skeleton) {
    return (
      <div className="movie-card movie-card--skeleton">
        <div className="movie-card__img--skeleton"></div>
        <div className="movie-card__title--skeleton"></div>
        <di className="movie-card__year--skeleton"></di>
      </div>
    );
  }

  const poster = movie.Poster !== "N/A" ? movie.Poster : "";
  const showPlaceholder = !poster || imageError;

  return (
    <Link to={`/${movie.imdbID}`}>
      {!showPlaceholder ? (
        <img
          src={poster}
          alt={movie.Title}
          className="movie-card__img"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="movie-card__poster-placeholder">
          Movie Poster
          <br />
          Not Available
        </div>
  )}
    <h3 className="movie-card__title">
      {movie.Title}
    </h3>
    <p className="movie-card__year">
      {movie.Year}
    </p>
</Link>
  
  );
};

export default MovieCard;
