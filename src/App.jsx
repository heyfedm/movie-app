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

const SAMPLE_MOVIES = [
  {
    id: 1,
    title: "Interstellar",
    year: "2014",
    rating: "8.7",
    poster: "#"
  },
  {
    id: 2,
    title: "inside out",
    year: "2014",
    rating: "8.7",
    poster: "#"
  },
];


function App() {
  const [searchMovie, setSearchMovie] = useState("");
  const [query, setQuery] = useState("");
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("movie-watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("movie-watchlist", JSON.stringify(watchlist));
  }, [watchlist]);


  const filteredMovies = SAMPLE_MOVIES.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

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
    <BrowserRouter>
      <Navbar watchlistCount={watchlist.length} />
      <header title="Movie App" message="Search for movies, check ratings and save your watchlist!" />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              movies={filteredMovies}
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
              movies={SAMPLE_MOVIES}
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

