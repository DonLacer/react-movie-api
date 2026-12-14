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

  if (loading) return <p>Loading...</p>;

  return (
    <div className="movie-details">
      <img src={movie?.Poster} alt={movie?.Title} />

      <div>
        <h1>{movie?.Title}</h1>
        <p>{movie?.Year}</p>
        <p>{movie?.Genre}</p>
        <p>Rating: {movie?.imdbRating}</p>
        <p>{movie?.Plot}</p>
      </div>
    </div>
  );
};

export default MovieDetails;
