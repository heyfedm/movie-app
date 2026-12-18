import { Link } from "react-router-dom";

export default function MovieCard(prop) {
    return (
        <div style={{
            width: "220px", border: "1px solid #1f5a6e", borderRadius: "10px", overflow: "hidden", display: "flex", backgroundColor: "white", flexDirection: "column"
        }}>
            <Link to={`/movie/${prop.movie.id}`}>
                <img
                    src={prop.movie.poster}
                    alt={prop.movie.title}
                    style={{
                        width: "100%",
                        height: "250px",
                        objectFit: "cover",
                        display: "block"
                    }}
                />
            </Link>

            <div style={{ padding: "10px", display: "flex", flexDirection: "column", gap: "5px", flex: 1 }}>
                <Link
                    to={`/movie/${prop.movie.id}`}
                    style={{ textDecoration: "none", color: "#000000ff" }}
                >
                    <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{prop.movie.title}</h3>
                </Link>

                <p style={{ margin: 0, fontSize: "0.95rem" }}>
                    {prop.movie.year} · ☆ {prop.movie.rating}
                </p>

                <button
                    onClick={() => prop.onToggleWatchlist(prop.movie)}
                    style={{
                        marginTop: "auto",
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border: prop.isInWatchlist ? "2px solid #1f5a6e" : "none",
                        backgroundColor: prop.isInWatchlist ? "white" : "#1f5a6e",
                        color: prop.isInWatchlist ? "#1f5a6e" : "white",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }}>
                    {prop.isInWatchlist ? "In Watchlist" : "+ Watchlist"}
                </button>
            </div>
        </div>
    );
}