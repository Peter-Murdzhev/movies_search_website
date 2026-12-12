import { useNavigate } from "react-router-dom"

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div className="movie_card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <h1>{movie?.title?.length < 50 ? movie.title : movie.title?.substring(0, 51) + "..."}</h1>
      <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt={movie.title} />
      <p style={{ color: "yellow", textAlign: "center", fontSize: "12px" }}><strong>Rating:{movie.vote_average}</strong></p>
      <p className="release_date">{movie.release_date}</p>
    </div>
  )
}

export default MovieCard;