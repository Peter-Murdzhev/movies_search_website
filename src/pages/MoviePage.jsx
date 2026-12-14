import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
import Spinner from "../components/Spinner";
import Review from "../components/Review";
import MediaDisplay from "../components/MediaDisplay";
import { MdFavorite } from 'react-icons/md';
import { supabase } from "../supabaseClient/supabase-client";
import NotificationToaster from "../components/NotificationToaster";
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import SEO from "../components/SEO"

const MoviePage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [actors, setActors] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [trailerURL, setTrailerURL] = useState("");
  const [isFavourite, setIsFavourite] = useState(false);
  const [showToaster, setShowToaster] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  //production stage fetch
  useEffect(() => {
    const fetchMovie = async () => {
      const response = await fetch(`/api/tmdb-movie?id=${id}`);
      const data = await response.json();

      setMovie(data);
      setActors(data.credits.cast?.slice(0, 10));
      setReviews(data.reviews.results?.slice(0, 10));
      const video = data.videos.results?.find(vid => vid.type === "Trailer" && vid.site === "YouTube");

      if (video) {
        setTrailerURL(`https://www.youtube.com/embed/${video.key}`);
      }
    }

    fetchMovie();
  }, [id])

  //dev stage fetch
  // useEffect(() => {
  //   const fetchMovie = async () => {
  //     const response = await
  //       fetch(`https://api.themoviedb.org/3/movie/${id}?append_to_response=credits,reviews,videos`, {
  //         headers: {
  //           accept: "application/json",
  //           Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
  //         }
  //       });
  //     const data = await response.json();

  //     setMovie(data);
  //     setActors(data.credits.cast?.slice(0, 10));
  //     setReviews(data.reviews.results?.slice(0, 10));
  //     const video = data.videos.results?.find(vid => vid.type === "Trailer" && vid.site === "YouTube");

  //     if (video) {
  //       setTrailerURL(`https://www.youtube.com/embed/${video.key}`);
  //     }
  //   }

  //   fetchMovie();
  // }, [id])

  useEffect(() => {
    if (movie) {
      window.scroll(0, 0);
    }
  }, [movie])

  useEffect(() => {
    if (!auth.session) {
      return;
    }

    const checkFavourite = async () => {
      const { data, error } = await supabase
        .from("favourite_movies")
        .select("id")
        .eq("movie_id", id)
        .maybeSingle();

      if (error) {
        console.log(error.message);
      }

      if (data !== null) {
        setIsFavourite(true);
      }
    }

    checkFavourite();
  }, [movie])

  const toggleFavourite = async () => {
    if (!auth.session) {
      navigate("/login");
      return;
    }

    const favouriteMovies = JSON.parse(localStorage.getItem("favourite_movies"));

    if (!isFavourite) {
      if (favouriteMovies?.length >= 39) {
        setShowToaster(true);
        return;
      }

      const { data, error } = await supabase
        .from("favourite_movies")
        .insert({
          movie_id: movie.id
        })

      if (error) {
        console.log(error.message);
      } else {
        favouriteMovies.push(movie);
        localStorage.setItem("favourite_movies", JSON.stringify(favouriteMovies));
        setIsFavourite(true);
      }
    } else {
      const { error } = await supabase
        .from("favourite_movies")
        .delete()
        .eq("movie_id", movie.id);

      if (error) {
        console.log(error.message);
      } else {
        localStorage.setItem("favourite_movies",
          JSON.stringify(favouriteMovies.filter(m => m.id !== movie.id)));
        setIsFavourite(false);
      }
    }
  }

  useEffect(() => {
    if (!showToaster) {
      return;
    }

    const timer = setTimeout(() => {
      setShowToaster(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showToaster])

  if (!movie) {
    return <Spinner />
  }

  return (
    <>
      <SEO
        title={`${movie.title} | Movies Finder Hub`}
        description={`Browse ${movie.title}, explore it's story, cast, details and trailer on Movies Finder Hub`}
        link={`/movie/${movie.id}`}
     />

      {showToaster && <NotificationToaster />}

      <div className="movie_page">
        <MdFavorite color={isFavourite ? "red" : "white"} className="favourites_icon"
          onClick={toggleFavourite} />
        <div className="movie_intro">
          <h1>{movie.title}</h1>
          <MediaDisplay imageSrc={movie.poster_path} trailerSrc={trailerURL} />
          <p><strong>Rating: {movie.vote_average}</strong></p>
        </div>

        <p className="description">{movie.overview}</p>
      </div>

      <div className="divider"></div>

      <div className="info_block" style={{
        alignSelf: "center", backgroundColor: "#04418d", padding: "10px",
        borderRadius: "12px", boxShadow: "0 10px 25px rgba(37, 37, 218, 0.6)",
        width: "80%", margin: "0 auto", lineHeight: "1.5"
      }}>
        <p>Actors:</p>
        <ul>
          {actors.map((actor, index) => (
            <li key={index}>{" " + actor.name}</li>
          ))}
        </ul>
      </div>

      <div className="movie_information">
        <div className="info_block">
          <p>Genres:</p>
          <ul>
            {movie.genres.map((genre, index) => (
              <li key={index}>{genre.name}</li>
            ))}
          </ul>
        </div>

        <div className="info_block">
          <p>Countries:</p>
          <ul>
            {movie.production_countries.map((country, index) => (
              <li key={index}>{country.name}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="info_block" style={{ alignSelf: "center", fontSize: "14px" }}>
        <p style={{ fontSize: "14px", marginTop: "30px" }}>Languages:</p>
        <ul>
          {movie.spoken_languages.map((language, index) => (
            <li key={index}>{language.english_name}</li>
          ))}
        </ul>
      </div>

      <p style={{
        fontSize: "14px", margin: "0 auto",
        marginBottom: "40px", marginTop: "20px"
      }}>Release date: {movie.release_date}</p>

      <div className="divider"></div>

      {
        reviews.length > 0 &&
        <div className="reviews_section">
          <h2>Reviews:</h2>
          <br /><br />
          {reviews.map((review, index) => (<Review key={index} review={review} />))}
        </div>
      }
    </>
  )
}

export default MoviePage;