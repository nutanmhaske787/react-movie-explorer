
import "./MovieCard.css";

import { useNavigate } from "react-router-dom";

function MovieCard(props) {
    const navigate = useNavigate();
  return (
  <div
  className="movie-card"
  onClick={() => navigate(`/movie/${props.id}`)}
>

      <h3>{props.title}</h3>
      <p>⭐ {props.rating?.toFixed(1) || "N/A"} / 10</p>
    </div>
  );
}

export default MovieCard;
