import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

const MovieDetails = () => {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  async function getMovieDetails() {
    try {
      setLoading(true);
      const movieData = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`,
      );
      setMovie(movieData.data);
    } catch (error) {
      console.error("Error fetching movie details:", error);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }
  }

  useEffect(() => {
    getMovieDetails();
  }, [imdbID]);

  if (loading) return <p className="loading-message">Loading...</p>;

  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <Link to="/" className="movie-details__back-link">
          ← Back
        </Link>
      </div>

      <div className="movie-details__content">
        <div className="movie-details__poster--wrapper">
          <img
            className="movie-details__poster"
            src={movie?.Poster}
            alt={movie?.Title}
          />
          <div className="movie-details__info">
            <h1>{movie?.Title}</h1>
            <p>Year: {movie?.Year}</p>
            <p>Rating: {movie?.imdbRating}/10</p>
            <p>Released: {movie?.Released}</p>
          </div>
        </div>

        <div className="movie-details__text--wrapper">
          <div className="movie-details__detail">
            <h3>Genre</h3>
            <p>{movie?.Genre}</p>
          </div>

          <div className="movie-details__detail">
            <h3>Writer</h3>
            <p>{movie?.Writer}</p>
          </div>

          <div className="movie-details__detail">
            <h3>Actors</h3>
            <p>{movie?.Actors}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Plot</h3>
            <p>{movie?.Plot}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Language</h3>
            <p>{movie?.Language}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Awards</h3>
            <p>{movie?.Awards}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
