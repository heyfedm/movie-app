import MovieCard from "./MovieCard.jsx";

export default function MovieList(prop) {
if (prop.movies.length === 0){
        return (
            <p style={{ textAlign: "center", fontSize: "1.1rem", color: "#4b5563", marginTop: "30px" }}>
                No movies found!
            </p>
        );
    }

    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "20px",
                padding: "20px"
            }}>

            {prop.movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    isInWatchlist={prop.watchlist.some((item) => item.id === movie.id)}
                    onToggleWatchlist={prop.onToggleWatchlist}
                />
            ))}
        </div>
    );
}