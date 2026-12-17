import { Link } from "react-router-dom";

export default function Navbar (prop) {
    return (
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 24px", backgroundColor: "#1f5a6e", color: "white" }}>
            <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "1.2rem" }}>
                Movie App
            </Link>
            <div style={{ display: "flex", gap: "16px" }}>
                <Link to="/" style={{ color: "white", textDecoration: "none" }}>
                    Home
                </Link>
                <Link to="/watchlist" style={{ color: "white", textDecoration: "none" }}>
                    Watchlist ({prop.watchlistCount})
                </Link>
            </div>
        </nav>
    );
}