import {useState} from 'react';
import {BrowserRouter} from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';
import MovieCard from './components/MovieCard.jsx';
import MovieList from './components/MovieList.jsx'; 
import Footer from './components/Footer.jsx';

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
    title: "Interstellar",
    year: "2014",
    rating: "8.7",
    poster: "#"
  },
];


function App() {
  const [searchMovie, setSearchMovie] = useState ("");
  const [query, setQuery] = useState("");
  const [watchlist, setWatchlist] = useState([]);

  const filteredMovies = SAMPLE_MOVIES.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  function handleSearch(){
    console.log("Searching:", searchMovie);
    setQuery(searchMovie);
  }

  function handleReset(){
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
      <SearchBar
        searchMovie={searchMovie}
        setSearchMovie={setSearchMovie}
        onSearch={handleSearch}
        onReset={handleReset}
      />
      <MovieList
        movies={filteredMovies}
        watchlist={watchlist}
        onToggleWatchlist={handleToggleWatchlist}
      />
      <Footer message="Contact me at my Tiktok! @fed_med" bottom="Copyright © 2026 Hey Fed Studio. All rights reserved."/>
    </BrowserRouter>
  );
}

export default App

