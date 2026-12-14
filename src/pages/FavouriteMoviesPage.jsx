import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient/supabase-client';
import MovieCard from '../components/MovieCard';
import SEO from "../components/SEO"

const FavouriteMoviesPage = () => {
    const auth = useAuth();
    const [favouriteMovies, setFavouriteMovies] = useState(() => {
        return JSON.parse(localStorage.getItem("favourite_movies") || "[]");
    });
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!auth?.session && !auth?.isLoading) {
            navigate("/login")
        }
    }, [])

    //production stage fetch
    useEffect(() => {
        if (!auth.session) {
            return;
        }

        if (favouriteMovies?.length > 0) {
            setLoading(false);
            return;
        }

        const fetchMovies = async () => {
            try {
                const { data, error } = await supabase
                    .from("favourite_movies")
                    .select("movie_id");

                if (error) {
                    console.log(error.message);
                }

                const moviesIds = data.map(row => row.movie_id)

                if (moviesIds?.length === 0) {
                    setFavouriteMovies([]);
                    setLoading(false);
                    return;
                }

                const response = await fetch("/api/tmdb-favourites", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ moviesIds }),
                })

                if (!response.ok) {
                    console.log("Error fetching movies");
                    return;
                }

                const favourites = await response.json();

                setFavouriteMovies(favourites);
                localStorage.setItem("favourite_movies", JSON.stringify(favourites));
                setLoading(false);
            } catch (error) {
                console.log(error.message);
                setLoading(false);
            }
        }

        fetchMovies();
    }, [])

    //dev stage fetch
    // useEffect(() => {
    //     if (!auth.session) {
    //         return;
    //     }

    //     if (favouriteMovies.length > 0) {
    //         setLoading(false);
    //         return;
    //     }

    //     const fetchMovies = async () => {
    //         try {
    //             const { data, error } = await supabase
    //                 .from("favourite_movies")
    //                 .select("movie_id");

    //             if (error) {
    //                 console.log(error.message);
    //             }

    //             const moviesIds = data.map(row => row.movie_id)

    //             if (moviesIds.length === 0) {
    //                 setFavouriteMovies([]);
    //                 setLoading(false);
    //                 return;
    //             }

    //             const promises = moviesIds.map(id =>
    //                 fetch(`https://api.themoviedb.org/3/movie/${id}`, {
    //                     headers: {
    //                         accept: "application/json",
    //                         Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    //                     }
    //                 })
    //                     .then(result => result.json())
    //             )

    //             const movies = await Promise.all(promises);

    //             setFavouriteMovies(movies);
    //             localStorage.setItem("favourite_movies", JSON.stringify(movies));
    //             setLoading(false);
    //         } catch (error) {
    //             console.log(error.message);
    //             setLoading(false);
    //         }
    //     }

    //     fetchMovies();
    // }, [])

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut();
        localStorage.removeItem("favourite_movies")

        if (error) {
            console.log(error.message);
        }
        navigate("/");
    }

    return (
        <>
            <SEO
                title="Favourite movies"
                description="Saved movies."
                path="/favourites"
                noindex={true}
            />

            <div className="favourites_page">
                <h1>Favourite Movies</h1>
                <p>User: {auth.session?.user?.email}</p>
                <button onClick={handleLogout}>Logout</button>

                <div className="movies">
                    {
                        favouriteMovies?.length > 0 ? favouriteMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        )) : !loading && <p className="no_movies_message">
                            No movies found</p>
                    }
                </div>

            </div>
        </>
    )
}

export default FavouriteMoviesPage