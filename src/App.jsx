import {useState} from 'react';
import {BrowserRouter} from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';
import MovieCard from './components/MovieCard.jsx';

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
      <Navbar watchlistCount={0} />
      <SearchBar searchMovie = {searchMovie} setSearchMovie = {setSearchMovie} onSearch = {handleSearch} onReset = {handleReset}/>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", padding: "20px" }}>
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isInWatchlist={watchlist.some((item) => item.id === movie.id)}
            onToggleWatchlist={handleToggleWatchlist}
          />
        ))}
      </div>
    </BrowserRouter>
  );
}

export default App

