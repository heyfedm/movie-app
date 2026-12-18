import { Link } from "react-router-dom";
import MovieList from "../components/MovieList.jsx";

export default function Watchlist(prop) {
    return (
        <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "20px" }}>
            <h2 style={{ textAlign: "center", color: "#1f5a6e" }}>My Watchlist</h2>

            {prop.watchlist.length === 0 ? (
                <div style={{ textAlign: "center", marginTop: "30px" }}>
                    <p style={{ color: "#4b5563" }}>Your watchlist is currently empty</p>
                    <Link to="/" style={{ color: "#1f5a6e", fontWeight: "bold" }}>
                        Browse Movies
                    </Link>
                </div>
            ) : (
                <MovieList
                    movies={prop.watchlist}
                    watchlist={prop.watchlist}
                    onToggleWatchlist={prop.onToggleWatchlist}
                />
            )}
        </main>
    );
}
