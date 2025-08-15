import { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);

  const API_KEY = "3d7507187ba059e38af88eba8b5e06ee";

  const searchMovies = async () => {
    if (searchTerm.trim() === "") return;

    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchTerm}`
    );
    const data = await response.json();
    setMovies(data.results || []);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1 style={{ color: "#0d253f" }}>🎬 Movie Finder</h1>

      <input
        type="text"
        placeholder="Enter movie name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          width: "300px",
          marginRight: "10px",
        }}
      />
      <button
        onClick={searchMovies}
        style={{
          padding: "10px 15px",
          backgroundColor: "#01b4e4",
          border: "none",
          color: "white",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              background: "#fff",
              padding: "10px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.title}
                style={{ width: "100%", borderRadius: "8px" }}
              />
              <h3 style={{ color: "#0d253f" }}>{movie.title}</h3>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
