import "./Home.css";
import MovieCard from "../Components/MovieCard";
import { useState, useEffect } from "react";
import { getPopularMovies } from "../Services/api";

function Home() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const data = await getPopularMovies();
      setMovies(data);
    };

    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home">
      <div className="search-container">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          type="text"
          placeholder="Search for movies..."
        />
      </div>

      <h1>Discover Your Favourite Movies</h1>
      <p>Explore your favourite movies and discover something new.</p>

      <div className="movies-container">
        {filteredMovies.map((movie) => (
        <MovieCard
  key={movie.id}
  id={movie.id}
  title={movie.title}
  rating={movie.vote_average}
  poster={movie.poster_path}
/>
        ))}
      </div>
    </div>
  );
}

export default Home;