import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", width: "200px" }}>
      <Link to={`/movie/${movie.imdbID}`} style={{ textDecoration: "none", color: "black" }}>
        <img
          src={movie.Poster}
          alt={movie.Title}
          style={{ width: "100%", height: "300px", objectFit: "cover" }}
        />
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </Link>
    </div>
  );
}

export default MovieCard;
