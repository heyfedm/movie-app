import { useParams, Link } from "react-router-dom";

export default function MovieDetails(prop) {
    const { id } = useParams();
    const movie =
        prop.movies.find((m) => String(m.id) === id) ||
        prop.watchlist.find((m) => String(m.id) === id);

    if (!movie) {
        return (
            <main style={{ textAlign: "center", padding: "40px 20px" }}>
                <p style={{ fontSize: "1rem" }}>Movie not found</p>
                <Link to="/" style={{ color: "#1f5a6e", fontWeight: "bold" }}>
                    Back to Home
                </Link>
            </main>
        );
    }

    const isInWatchlist = prop.watchlist.some((item) => item.id === movie.id);

    return (
        <main style={{ maxWidth: "900px", margin: "0 auto", padding: "30px 20px" }}>
            <Link
                to="/"
                style={{ display: "flex",  marginBottom: "20px", color: "#1f5a6e", textDecoration: "none", fontWeight: "bold" }}>
                Back to movies
            </Link>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "30px", alignItems: "flex-start" }}>
                <img
                    src={movie.poster}
                    alt={movie.title}
                    style={{ height: "300px", borderRadius: "12px", objectFit: "cover" }}
                />

                <div style={{ flex: 1, minWidth: "260px", textAlign: "left"}}>
                    <h1 style={{ margin: "0 20px 10px 0", color: "#1f5a6e", display:"flex", lineHeight: "1.1"}}>
                        {movie.title} ({movie.year})
                    </h1>
                    <p style={{ fontSize: "1.1rem", margin: "0 0 16px 0", display: "flex", textAlign: "left"}}>
                        ☆ {movie.rating} / 10
                    </p>
                    <p style={{ lineHeight: "1.6", color: "#374151", marginBottom: "24px", display:"flex", textAlign: "left"}}>
                        {movie.overview || "No description available yet"}
                    </p>

                    <button
                        onClick={() => prop.onToggleWatchlist(movie)}
                        style={{
                            padding: "12px 24px",
                            borderRadius: "10px",
                            border: isInWatchlist ? "2px solid #1f5a6e" : "none",
                            backgroundColor: isInWatchlist ? "white" : "#1f5a6e",
                            color: isInWatchlist ? "#1f5a6e" : "white",
                            fontSize: "1rem",
                            fontWeight: "bold",
                            cursor: "pointer",
                            display: "flex"
                        }}
                    >
                        {isInWatchlist ? "Remove from Watchlist" : "+ Add to Watchlist"}
                    </button>
                </div>
            </div>
        </main>
    );
}