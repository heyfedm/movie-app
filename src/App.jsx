import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';
import MovieCard from './components/MovieCard.jsx';
import MovieList from './components/MovieList.jsx';
import Footer from './components/Footer.jsx';
import HomePage from "./pages/HomePage.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import Watchlist from "./pages/Watchlist.jsx";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function App() {
  const [searchMovie, setSearchMovie] = useState("");
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("movie-watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("movie-watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

useEffect(() => {
  setLoading(true);
  setError("");

  let url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
  if (query.trim() !== "") {
    url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
  }

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Not responding :(");
      }
      return response.json();
    })
    .then((data) => {
      const formattedMovies = data.results.map((movie) => ({
        id: movie.id,
        title: movie.title,
        year: movie.release_date ? movie.release_date.slice(0, 4) : "N/A",
        rating: movie.vote_average ? movie.vote_average.toFixed(1) : "N/A",
        poster: movie.poster_path
          ? IMAGE_BASE_URL + movie.poster_path
          : "https://placehold.co/300x450/1e293b/ffffff?text=No+Poster",
        overview: movie.overview || "No description available"
      }));
      setMovies(formattedMovies);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setMovies([]);
      setLoading(false);
    });
}, [query]);


  function handleSearch() {
    setQuery(searchMovie);
  }

  function handleReset() {
    setSearchMovie("");
    setQuery("");
  }

  function handleToggleWatchlist(movie) {
    const exists = watchlist.some((item) => item.id === movie.id);
    if (exists) {
      setWatchlist(watchlist.filter((item) => item.id !== movie.id));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  }

  return (
    <BrowserRouter basename="/movieapp">
      <Navbar watchlistCount={watchlist.length} />
      <header title="Movie App" message="Search for movies, check ratings and save your watchlist!" />
      
      {loading && (<p style={{ textAlign: "center", fontSize: "1.1rem", color: "#1f5a6e", marginTop: "20px" }}>Loading movies...</p>)}
      {error && (<p style={{ textAlign: "center", fontSize: "1.1rem", color: "red", marginTop: "20px" }}>Error: {error}</p>)}
      
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              movies={movies}
              watchlist={watchlist}
              searchMovie={searchMovie}
              setSearchMovie={setSearchMovie}
              onSearch={handleSearch}
              onReset={handleReset}
              onToggleWatchlist={handleToggleWatchlist}
            />
          }
        />
        <Route
          path="/movie/:id"
          element={
            <MovieDetails
              movies={movies}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          }
        />
        <Route
          path="/watchlist"
          element={
            <Watchlist
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          }
        />
      </Routes>

      <Footer message="Movie App" bottom="Copyright © 2026 Hey Fed Studio. All rights reserved." />
    </BrowserRouter>
  );
}

export default App

