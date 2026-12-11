import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getMovieDetails } from "../Services/api";
import "./MovieDetails.css";
import { useNavigate } from "react-router-dom";

function MovieDetails() {
    const navigate = useNavigate();
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return <h2>Loading movie details...</h2>;
  }

  return (
    <div className="movie-details">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="movie-info">
        <h1>{movie.title}</h1>
        <p>⭐ Rating: {movie.vote_average?.toFixed(1)} / 10</p>

<p>Release Date: {movie.release_date}</p>
<p>
  Genres: {movie.genres.map((genre) => genre.name).join(", ")}
</p>
        <p>{movie.overview}</p>
        <button onClick={() => navigate("/")}>
  Back to Home
</button>
      </div>
    </div>
  );
}

export default MovieDetails;