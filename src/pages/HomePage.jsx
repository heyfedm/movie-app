import SearchBar from "../components/SearchBar.jsx";
import MovieList from "../components/MovieList.jsx";

export default function HomePage(prop) {
    return (
        <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "20px" }}>
            <SearchBar
                searchMovie={prop.searchMovie}
                setSearchMovie={prop.setSearchMovie}
                onSearch={prop.onSearch}
                onReset={prop.onReset}
            />
            <MovieList
                movies={prop.movies}
                watchlist={prop.watchlist}
                onToggleWatchlist={prop.onToggleWatchlist}
            />
        </main>
    );
}